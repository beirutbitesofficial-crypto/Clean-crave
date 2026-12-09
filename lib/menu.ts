/**
 * CleanCrave menu — from the kitchen's recipe sheet.
 * Prices in USD. Macros in grams: p = protein, c = carbs, f = fat.
 *
 * Edit freely: change a price or a macro, add a meal, or add `soldOut: true` to switch off its + button.
 * Every meal and category also carries its Arabic text in `ar` — keep the two in step when you edit.
 * `best: true` puts a meal in the Best sellers row; `side: true` lets the customer pick rice or potato.
 * To show a photo inside a meal's ring, put `public/menu/<name>.webp` in place and add `img: "<name>"`.
 */

export type Item = {
  id: string;
  name: string;
  desc: string;
  /** Arabic name and ingredients, shown when the site is switched to Arabic. */
  ar: { name: string; desc: string };
  price: number;
  kcal: number;
  /** Protein, grams. */
  p: number;
  /** Carbs, grams. */
  c: number;
  /** Fat, grams. */
  f: number;
  /** /menu/<img>.webp — optional photo shown inside the macro ring. */
  img?: string;
  soldOut?: boolean;
  /** Shown again in the "Best sellers" row at the top of the menu. */
  best?: boolean;
  /** The customer picks rice or potato when adding it. */
  side?: boolean;
  /** Shown instead of the dollar price, in Lebanese pounds. Totals still add the dollar price. */
  lbp?: number;
};

/** The two sides a customer can pick on a meal marked `side`. */
export const SIDES = ["potato", "rice"] as const;
export type Side = (typeof SIDES)[number];

export type Category = {
  id: string;
  /** Arabic title and the line under it. */
  ar: { title: string; script: string };
  title: string;
  /** Italic line under the title. */
  script: string;
  items: Item[];
};

/** Raise this when the menu below is replaced, so the live site switches to it (partners and contact details are kept). */
export const MENU_VERSION = 5;

export const menu: Category[] = [
  {
    id: "breakfast",
    ar: { title: "الفطور", script: "بداية قوية" },
    title: "Breakfast",
    script: "start strong",
    items: [
      {
        id: "scrambled-eggs-mozzarella",
        ar: { name: "بيض مخفوق مع الموزاريلا", desc: "بيض كامل، جبنة موزاريلا، وخضار مشكّلة، مع ملح وفلفل أسود وبابريكا." },
        name: "Scrambled Eggs with Mozzarella",
        desc: "Whole eggs, mozzarella, and mixed vegetables, with salt, black pepper, and paprika.",
        price: 7,
        kcal: 285,
        p: 23,
        c: 8,
        f: 18,
      },
      {
        id: "protein-oats-berries",
        ar: { name: "شوفان البروتين والتوت", desc: "شوفان، مسحوق بروتين بالفانيليا، بذور اليقطين، فراولة، جوز هند مبشور، خلاصة الفانيليا، ومُحلٍّ خالٍ من السعرات." },
        name: "Protein Oats & Berries",
        desc: "Rolled oats, vanilla protein powder, pumpkin seeds, strawberries, shredded coconut, vanilla essence, and zero-calorie sweetener.",
        price: 9,
        kcal: 370,
        p: 32,
        c: 39,
        f: 11,
      },
      {
        id: "turkey-cream-cheese-sandwich",
        ar: { name: "ساندويش الحبش والجبنة الكريمية", desc: "خبز تشاباتا، صدر حبش، جبنة كريمية، خس، وبندورة." },
        name: "Turkey & Cream Cheese Sandwich",
        desc: "Ciabatta bread, turkey breast, cream cheese, lettuce, and tomato.",
        price: 8,
        kcal: 380,
        p: 35,
        c: 44,
        f: 8,
      },
      {
        id: "protein-pancakes-berries",
        ar: { name: "بان كيك البروتين والتوت", desc: "طحين، حليب، بيضة كاملة، مسحوق بروتين، لبن يوناني، بيكنغ باودر، وتوت. مع عسل أو شراب القيقب الخالي من السكر عند الطلب." },
        name: "Protein Pancakes & Berries",
        desc: "Flour, milk, whole egg, protein powder, Greek yogurt, baking powder, and berries. Honey or sugar-free maple syrup on the side on request.",
        price: 10,
        kcal: 475,
        p: 51,
        c: 42,
        f: 11,
        best: true,
      },
      {
        id: "eggs-halloumi-vegetables",
        ar: { name: "بيض مع الحلوم والخضار", desc: "بيض كامل، جبنة حلوم، بندورة، وسبانخ، مع فلفل أسود وبابريكا." },
        name: "Eggs with Halloumi & Vegetables",
        desc: "Whole eggs, halloumi, tomato, and spinach, with black pepper and paprika.",
        price: 7,
        kcal: 305,
        p: 22,
        c: 6,
        f: 22,
      },
      {
        id: "halloumi-pesto-sandwich",
        ar: { name: "ساندويش الحلوم والبيستو", desc: "خبز حبوب كاملة، جبنة حلوم مشوية، بندورة، خس، وصلصة بيستو." },
        name: "Halloumi & Pesto Sandwich",
        desc: "Whole-grain bread, grilled halloumi, tomato, lettuce, and pesto.",
        price: 7.5,
        kcal: 465,
        p: 23,
        c: 39,
        f: 25,
      },
    ],
  },
  {
    id: "lunch",
    ar: { title: "الغداء", script: "طاقة من جديد" },
    title: "Lunch",
    script: "refuel",
    items: [
      {
        id: "chicken-tawouk-potatoes",
        ar: { name: "شيش طاووق مع البطاطا", desc: "شيش طاووق مطبوخ، زبدة، بطاطا بالقلاية الهوائية، ومخلل." },
        name: "Chicken Taouk & Potatoes",
        desc: "Cooked chicken taouk, butter, air-fried potatoes, and pickles.",
        price: 10,
        kcal: 560,
        p: 66,
        c: 33,
        f: 16,
        best: true,
        side: true,
      },
      {
        id: "chicken-potato-bowl",
        ar: { name: "طبق الدجاج والبطاطا", desc: "بطاطا، دجاج فاهيتا، موزاريلا مبشورة، بصل، فليفلة حلوة، ثوم، صلصة الصويا، عصير البرتقال، وبهارات." },
        name: "Chicken & Potato Bowl",
        desc: "Potato, chicken fajita, shredded mozzarella, onion, bell pepper, garlic, soy sauce, orange juice, and seasonings.",
        price: 10,
        kcal: 530,
        p: 52,
        c: 37,
        f: 18,
        side: true,
      },
      {
        id: "lebanese-chicken-rice",
        ar: { name: "دجاج وأرز على الطريقة اللبنانية", desc: "دجاج، أرز، زبدة، بصل، جزر، بندورة، ثوم، معجون البندورة، وبابريكا." },
        name: "Lebanese Chicken & Rice",
        desc: "Chicken, rice, butter, onion, carrot, tomato, garlic, tomato paste, and paprika.",
        price: 10,
        kcal: 510,
        p: 53,
        c: 47,
        f: 12,
              },
      {
        id: "chicken-pesto-pasta",
        ar: { name: "باستا الدجاج بالبيستو", desc: "صدر دجاج، باستا، صلصة بيستو، حليب خالي الدسم، ولمسة من الزبدة." },
        name: "Chicken Pesto Pasta",
        desc: "Chicken breast, pasta, pesto, skim milk, and a touch of butter.",
        price: 10,
        kcal: 555,
        p: 49,
        c: 42,
        f: 20,
      },
      {
        id: "smoked-salmon-cream-cheese-ciabatta",
        ar: { name: "تشاباتا السلمون المدخن والجبنة الكريمية", desc: "خبز تشاباتا، سلمون مدخن، جبنة كريمية خفيفة، خيار، وعصير الليمون." },
        name: "Smoked Salmon & Cream Cheese Ciabatta",
        desc: "Ciabatta bread, smoked salmon, light cream cheese, cucumber, and lemon juice.",
        price: 9,
        kcal: 340,
        p: 27,
        c: 37,
        f: 9,
        best: true,
      },
      {
        id: "tuna-rice-salad",
        ar: { name: "سلطة التونة والأرز", desc: "تونة بالماء، أرز، خيار، بندورة، عصير الليمون، وزيت زيتون." },
        name: "Tuna & Rice Salad",
        desc: "Tuna in water, rice, cucumber, tomato, lemon juice, and olive oil.",
        price: 7.5,
        kcal: 380,
        p: 38,
        c: 40,
        f: 7,
              },
      {
        id: "chicken-tomato-pasta",
        ar: { name: "باستا الدجاج وصلصة البندورة", desc: "صدر دجاج، باستا، صلصة بندورة، بصل، ثوم، وزيت زيتون." },
        name: "Chicken & Tomato Pasta",
        desc: "Chicken breast, pasta, tomato passata, onion, garlic, and olive oil.",
        price: 10,
        kcal: 565,
        p: 49,
        c: 55,
        f: 11,
      },
      {
        id: "chicken-broccoli-rice",
        ar: { name: "دجاج وبروكلي مع الأرز", desc: "صدر دجاج، أرز بسمتي، بروكلي، صلصة الصويا، ثوم، وزيت زيتون." },
        name: "Chicken & Broccoli with Rice",
        desc: "Chicken breast, basmati rice, broccoli, soy sauce, garlic, and olive oil.",
        price: 8.5,
        kcal: 515,
        p: 50,
        c: 45,
        f: 14,
              },
      {
        id: "chicken-buffalo-wrap",
        ar: { name: "لفافة الدجاج بصلصة البافلو", desc: "خبز تورتيلا بالقمح الكامل، صدر دجاج، صلصة بافلو كريمية، خس، وبندورة." },
        name: "Chicken & Buffalo Wrap",
        desc: "Whole-wheat wrap, chicken breast, creamy Buffalo dip, lettuce, and tomato.",
        price: 9,
        kcal: 425,
        p: 48,
        c: 36,
        f: 10,
      },
    ],
  },
  {
    id: "dinner",
    ar: { title: "العشاء", script: "ختامها خفيف" },
    title: "Dinner",
    script: "finish clean",
    items: [
      {
        id: "turkey-avocado-wrap",
        ar: { name: "لفافة الحبش والأفوكادو", desc: "خبز تورتيلا بالقمح الكامل، صدر حبش، أفوكادو، بندورة، بصل، ملح، وفلفل أسود." },
        name: "Turkey & Avocado Wrap",
        desc: "Whole-wheat tortilla wrap, turkey breast, avocado, tomato, onion, salt, and black pepper.",
        price: 7.5,
        kcal: 405,
        p: 35,
        c: 39,
        f: 13,
      },
      {
        id: "honey-mustard-chicken-salad",
        ar: { name: "سلطة الدجاج بصلصة العسل والخردل", desc: "صدر دجاج، خس، جزر، بندورة كرزية، لبن يوناني قليل الدسم، خردل، عسل، ثوم، وبابريكا." },
        name: "Honey Mustard Chicken Salad",
        desc: "Chicken breast, lettuce, carrot, cherry tomatoes, low-fat Greek yogurt, mustard, honey, garlic, and paprika.",
        price: 8,
        kcal: 505,
        p: 66,
        c: 31,
        f: 12,
        best: true,
      },
      {
        id: "chicken-caesar-salad",
        ar: { name: "سلطة الدجاج والسيزر", desc: "صدر دجاج، خس، وصلصة سيزر خفيفة من اللبن اليوناني، خردل ديجون، صلصة ورشستر، ثوم، حامض، وبارميزان." },
        name: "Chicken & Caesar Salad",
        desc: "Chicken breast and lettuce with a light Caesar dressing of Greek yogurt, Dijon mustard, Worcestershire sauce, garlic, lemon, and parmesan.",
        price: 8.5,
        kcal: 342,
        p: 60,
        c: 7,
        f: 7,
      },
      {
        id: "chicken-hummus-wrap",
        ar: { name: "لفافة الدجاج والحمص", desc: "خبز تورتيلا بالقمح الكامل، صدر دجاج، حمص، خس، بندورة، ومخلل." },
        name: "Chicken & Hummus Wrap",
        desc: "Whole-wheat wrap, chicken breast, hummus, lettuce, tomato, and pickles.",
        price: 8.5,
        kcal: 520,
        p: 48,
        c: 49,
        f: 14,
      },
    ],
  },
  {
    id: "snacks",
    ar: { title: "سناك", script: "بين الوجبات" },
    title: "Snacks",
    script: "in between",
    items: [
      {
        id: "greek-yogurt-berries",
        ar: { name: "لبن يوناني مع التوت", desc: "لبن يوناني سادة، مسحوق بروتين بالفانيليا، فراولة أو توت مجمّد، غرانولا، وبذور اليقطين." },
        name: "Greek Yogurt & Berries",
        desc: "Plain Greek yogurt, vanilla protein powder, strawberries or frozen berries, granola, and pumpkin seeds.",
        price: 10,
        kcal: 440,
        p: 40,
        c: 43,
        f: 13,
      },
      {
        id: "chocolate-protein-yogurt",
        ar: { name: "لبن بروتين بالشوكولاتة", desc: "لبن يوناني سادة، مسحوق بروتين بالشوكولاتة، فراولة أو توت مجمّد، بذور اليقطين، وغرانولا." },
        name: "Chocolate Protein Yogurt",
        desc: "Plain Greek yogurt, chocolate protein powder, strawberries or frozen berries, pumpkin seeds, and granola.",
        price: 10,
        kcal: 440,
        p: 40,
        c: 43,
        f: 13,
      },
      {
        id: "banana-protein-yogurt",
        ar: { name: "لبن البروتين والموز", desc: "موز، مسحوق بروتين بالفانيليا، لبن يوناني سادة، توت مشكّل، خلاصة الفانيليا، غرانولا، وبذور اليقطين." },
        name: "Banana & Protein Yogurt",
        desc: "Banana, vanilla protein powder, plain Greek yogurt, mixed berries, vanilla essence, granola, and pumpkin seeds.",
        price: 9,
        kcal: 525,
        p: 42,
        c: 61,
        f: 15,
      },
    ],
  },
  {
    id: "protein-shake",
    ar: { title: "مخفوق البروتين", script: "طاقة سريعة" },
    title: "Protein Shake",
    script: "quick fuel",
    items: [
      {
        id: "banana-protein-oats",
        ar: { name: "شوفان بالموز والبروتين", desc: "شوفان، حليب، موز، مسحوق بروتين بالفانيليا، وقرفة." },
        name: "Banana & Protein Oats",
        desc: "Rolled oats, milk, banana, vanilla protein powder, and cinnamon.",
        price: 5,
        kcal: 420,
        p: 31,
        c: 55,
        f: 9,
      },
    ],
  },
  {
    id: "dips",
    ar: { title: "صلصات منزلية", script: "زيدها نكهة" },
    title: "Homemade Dips",
    script: "add some flavour",
    items: [
      {
        id: "creamy-buffalo-dip",
        ar: { name: "صلصة بافلو كريمية", desc: "لبن يوناني مصفّى خالي الدسم، صلصة فلفل حار، ثوم، بابريكا مدخنة، خل، وبصل. القيم لكل 50\u00a0غ." },
        name: "Creamy Buffalo Dip",
        desc: "Strained 0% Greek yogurt, cayenne hot sauce, garlic, smoked paprika, vinegar, and onion. Macros per 50\u00a0g.",
        price: 1.7,
        lbp: 150000,
        kcal: 30,
        p: 4,
        c: 2,
        f: 0,
      },
      {
        id: "smoky-bbq-dip",
        ar: { name: "صلصة باربكيو مدخنة", desc: "لبن يوناني مصفّى خالي الدسم، معجون بندورة، خل تفاح، صلصة ورشستر، بابريكا مدخنة، ثوم، بصل، وعسل. القيم لكل 50\u00a0غ." },
        name: "Smoky BBQ Dip",
        desc: "Strained 0% Greek yogurt, tomato paste, apple cider vinegar, Worcestershire sauce, smoked paprika, garlic, onion, and honey. Macros per 50\u00a0g.",
        price: 1.7,
        lbp: 150000,
        kcal: 40,
        p: 4,
        c: 5,
        f: 0,
      },
      {
        id: "garlic-yogurt-dip",
        ar: { name: "صلصة اللبن والثوم", desc: "لبن يوناني مصفّى خالي الدسم، عصير الليمون، ثوم، ونعناع مجفف. القيم لكل 50\u00a0غ." },
        name: "Garlic Yogurt Dip",
        desc: "Strained 0% Greek yogurt, lemon juice, garlic, and dried mint. Macros per 50\u00a0g.",
        price: 1.7,
        lbp: 150000,
        kcal: 31,
        p: 5,
        c: 3,
        f: 0,
      },
    ],
  },
  {
    id: "extras",
    ar: { title: "إضافات", script: "لمسة حلوة" },
    title: "Extras",
    script: "a little extra",
    items: [
      {
        id: "honey",
        ar: { name: "عسل", desc: "20 غ عسل على الجنب." },
        name: "Honey",
        desc: "20\u00a0g of honey on the side.",
        price: 1.12,
        lbp: 100000,
        kcal: 108,
        p: 4,
        c: 20,
        f: 1,
      },
    ],
  },
  {
    id: "soft-drinks",
    ar: { title: "مشروبات غازية", script: "صفر سعرات" },
    title: "Soft Drinks",
    script: "zero calories",
    items: [
      {
        id: "pepsi-diet",
        ar: { name: "بيبسي دايت", desc: "مشروب غازي بدون سعرات." },
        name: "Pepsi Diet",
        desc: "Zero-calorie soft drink.",
        price: 1.34,
        lbp: 120000,
        kcal: 0,
        p: 0,
        c: 0,
        f: 0,
      },
      {
        id: "7up-diet",
        ar: { name: "سفن أب دايت", desc: "مشروب غازي بدون سعرات." },
        name: "7UP Diet",
        desc: "Zero-calorie soft drink.",
        price: 1.34,
        lbp: 120000,
        kcal: 0,
        p: 0,
        c: 0,
        f: 0,
      },
    ],
  },
];

/** What a meal costs, as shown: "$7.50", or "150,000 LL" for a meal priced in Lebanese pounds. */
export const priceOf = (item: Item, qty = 1) => (item.lbp ? `${(item.lbp * qty).toLocaleString("en-US")} LL` : money(item.price * qty));

/** $7 · $7.50 · $28 */
export const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

/** Quick filters on the menu — the "what are you eating for" chips. */
export const goals = [
  { id: "all", label: "Everything", ar: "الكل", test: (_: Item) => true },
  { id: "protein", label: "50 g+ protein", ar: "50 غ بروتين وأكثر", test: (i: Item) => i.p >= 50 },
  { id: "light", label: "350 kcal or less", ar: "350 سعرة أو أقل", test: (i: Item) => i.kcal <= 350 },
  { id: "lowcarb", label: "20 g carbs or less", ar: "20 غ كربوهيدرات أو أقل", test: (i: Item) => i.c <= 20 },
] as const;

export type GoalId = (typeof goals)[number]["id"];

/** Facts for the hero and stats band — always computed from the menu, never typed by hand. */
export function menuStats(items: Item[]) {
  // Dips and other small sides don't count as meals: the "from $" and "lightest" facts are about meals.
  const meals = items.filter((i) => i.kcal >= 150);
  const list = meals.length ? meals : items;
  return {
    meals: list.length,
    topProtein: list.reduce((a, b) => (b.p > a.p ? b : a)),
    lightest: Math.min(...list.map((i) => i.kcal)),
    from: Math.min(...list.map((i) => i.price)),
  };
}
