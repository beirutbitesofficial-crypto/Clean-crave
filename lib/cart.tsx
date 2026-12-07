"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { checkCode, recordOrder } from "@/app/actions";
import { useLang } from "./i18n";
import { useContent } from "./content";
import { type Item, money, priceOf, SIDES, type Side } from "./menu";

/** `side` is set on meals where the customer picked rice or potato; each pick is its own line. */
export type Line = { id: string; qty: number; side?: Side };
export type FullLine = Line & { item: Item; key: string };
/** One line per meal and side: "chicken-tawouk-potatoes" or "chicken-tawouk-potatoes:rice". */
export const lineKey = (l: { id: string; side?: Side }) => (l.side ? `${l.id}:${l.side}` : l.id);
export type Totals = { price: number; kcal: number; p: number; c: number; f: number };
/** The partner (e.g. a gym) whose link or QR code brought this visitor. Never shown to them. */
export type Ref = { code: string; at: number };

type Cart = {
  lines: FullLine[];
  count: number;
  totals: Totals;
  open: boolean;
  setOpen: (v: boolean) => void;
  /** Adds one. A meal that needs a side opens the rice-or-potato picker instead, unless the side is given. */
  add: (id: string, side?: Side) => void;
  /** By line key (see lineKey). */
  setQty: (key: string, qty: number) => void;
  /** All of a meal in the order, whatever its side. */
  qtyOf: (id: string) => number;
  /** The meal waiting for its side to be picked. */
  picking: Item | null;
  setPicking: (item: Item | null) => void;
  clear: () => void;
  name: string;
  setName: (t: string) => void;
  notes: string;
  setNotes: (t: string) => void;
  /** Bumped on every add — the order pill uses it to bounce. */
  pulse: number;
  /** wa.me link with the whole order written out. */
  orderLink: string;
  /** Call when the order goes to WhatsApp. */
  sent: () => void;
};

const CartContext = createContext<Cart | null>(null);
const STORAGE = "cleancrave.order.v1";
/** A partner gets the visitor's orders for this long after the visitor opened their link. */
const REF_DAYS = 30;
/** Every order carries a short number, so the kitchen and the admin panel can point at the same order. */
const newOrderNo = () => String(Math.floor(10000 + Math.random() * 90000));

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [ref, setRef] = useState<Ref | null>(null);
  const [orderNo, setOrderNo] = useState("");
  const [restored, setRestored] = useState(false);
  const [picking, setPicking] = useState<Item | null>(null);
  const { t } = useLang();
  const { findItem, whatsappLink } = useContent();

  // Restore (per-device convenience only; ignore if storage is blocked).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE) || "null") as { lines?: Line[]; name?: string; notes?: string; ref?: Ref | null } | null;
      if (saved) {
        setRaw(
          (saved.lines ?? []).flatMap((l) => {
            const item = findItem(l.id);
            if (!item || !(l.qty > 0)) return [];
            const side = item.side ? (SIDES.includes(l.side as Side) ? l.side : SIDES[0]) : undefined;
            return [{ id: l.id, qty: l.qty, ...(side && { side }) }];
          })
        );
        setName(saved.name ?? "");
        setNotes(saved.notes ?? "");
        if (saved.ref?.code && Date.now() - saved.ref.at < REF_DAYS * 864e5) setRef(saved.ref);
      }
    } catch {}
    setOrderNo(newOrderNo());
    setRestored(true);
    // A partner's link or QR code: cleancrave.com/?ref=CODE. Checked quietly, then taken out of the address bar.
    try {
      const url = new URL(window.location.href);
      const code = url.searchParams.get("ref");
      if (code) {
        checkCode(code).then((found) => found && setRef({ code: found, at: Date.now() }), () => {});
        url.searchParams.delete("ref");
        history.replaceState(history.state, "", url.pathname + url.search + url.hash);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      localStorage.setItem(STORAGE, JSON.stringify({ lines: raw, name, notes, ref }));
    } catch {}
  }, [raw, name, notes, ref, restored]);

  const add = useCallback((id: string, side?: Side) => {
    const item = findItem(id);
    if (!item) return;
    if (item.side && !side) return setPicking(item);
    const line: Line = item.side ? { id, qty: 1, side } : { id, qty: 1 };
    const key = lineKey(line);
    setRaw((ls) => (ls.some((l) => lineKey(l) === key) ? ls.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(l.qty + 1, 99) } : l)) : [...ls, line]));
    setPicking(null);
    setPulse((p) => p + 1);
  }, [findItem]);

  const setQty = useCallback((key: string, qty: number) => {
    setRaw((ls) => (qty <= 0 ? ls.filter((l) => lineKey(l) !== key) : ls.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(qty, 99) } : l))));
  }, []);

  const value = useMemo<Cart>(() => {
    const lines = raw.flatMap((l) => {
      const item = findItem(l.id);
      return item ? [{ ...l, item, key: lineKey(l) }] : [];
    });
    const totals = lines.reduce<Totals>(
      (t, { item, qty }) => ({
        price: t.price + item.price * qty,
        kcal: t.kcal + item.kcal * qty,
        p: t.p + item.p * qty,
        c: t.c + item.c * qty,
        f: t.f + item.f * qty,
      }),
      { price: 0, kcal: 0, p: 0, c: 0, f: 0 }
    );
    // Greeting and labels follow the visitor's language; meal names stay as on the kitchen's menu.
    const extra = [name.trim() && `${t.wa.name}: ${name.trim()}`, notes.trim() && `${t.wa.notes}: ${notes.trim()}`].filter(Boolean) as string[];
    const message = [
      t.wa.intro,
      "",
      ...lines.map(({ item, qty, side }) => `• ${qty} × ${item.name}${side ? ` (${side === "rice" ? "Rice" : "Potato"})` : ""} — ${priceOf(item, qty)}`),
      "",
      `${t.wa.total}: ${money(totals.price)}`,
      `${t.wa.macros}: ${totals.kcal} kcal · P ${totals.p} g · C ${totals.c} g · F ${totals.f} g`,
      ...(extra.length ? ["", ...extra] : []),
      ...(orderNo ? ["", `${t.wa.order} #${orderNo}`] : []),
    ].join("\n");

    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      totals,
      open,
      setOpen,
      add,
      setQty,
      qtyOf: (id) => raw.reduce((n, l) => (l.id === id ? n + l.qty : n), 0),
      picking,
      setPicking,
      clear: () => (setRaw([]), setNotes("")),
      name,
      setName,
      notes,
      setNotes,
      pulse,
      orderLink: whatsappLink(message),
      sent: () => {
        if (ref) recordOrder(ref.code, raw, orderNo).catch(() => {});
        setOrderNo(newOrderNo());
      },
    };
  }, [raw, open, add, setQty, name, notes, pulse, t, findItem, whatsappLink, ref, orderNo, picking]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
