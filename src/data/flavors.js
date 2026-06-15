import creamOnionImg  from '../assets/cream-onion.jpg'
import pizzaImg       from '../assets/pizza.jpg'
import periPeriImg    from '../assets/peri-peri.jpg'
import lemonChilliImg from '../assets/lemon-chilli.jpg'
import juicyTomatoImg from '../assets/juicy-tomato.jpg'

/* ── Shared magic-balls nutrition (same across all flavors) ── */
const BALLS_INDIA = {
  subtitle: 'Per 100g — Magic Balls',
  serving: [
    { val: '100g',      key: 'Per Serving' },
    { val: '369 Kcal',  key: 'Energy' },
    { val: '8.9g',      key: 'Protein' },
  ],
  headers: ['Nutrient', 'Magic Balls / 100g', '% RI'],
  rows: [
    ['Energy',              '369 Kcal (1545 KJ)', '18.45'],
    ['Protein',             '8.9g',               '17.80'],
    ['Total Carbohydrates', '82.01g',              '31.54'],
    ['Total Sugar',         '2.1g',                '2.33'],
    ['Total Fat',           '0.59g',               '0.84'],
    ['Saturated Fat',       '0.2g',                '1.00'],
    ['Sodium (Salt)',       '310mg (0.7g)',         '12.91'],
  ],
  note: '* Approximate values. % RI based on an average adult (8400 KJ / 2000 Kcal). Seasoning nutrition varies by flavour.',
}

const BALLS_US = {
  subtitle: 'Magic Balls — Per Serving (About 20–21 pcs / 23.7g)',
  serving: [
    { val: '23.7g',    key: 'Serving Size' },
    { val: '87 Kcal',  key: 'Calories' },
    { val: '3',        key: 'Servings/Pack' },
  ],
  headers: ['Nutrient', 'Per Serving', '% Daily Value'],
  rows: [
    ['Total Fat',               '0g',      '0%'],
    ['— Saturated Fat',         '0g',      '0%'],
    ['— Trans Fat',             '0g',      '—'],
    ['Cholesterol',             '0mg',     '3%'],
    ['Sodium',                  '73.4mg',  '7%'],
    ['Total Carbohydrate',      '18.9g',   '5%'],
    ['— Dietary Fiber',         '1.1g',    '0%'],
    ['— Total Sugars',          '0g',      '—'],
    ['— Includes Added Sugars', '0g',      '0%'],
    ['Protein',                 '2.3g',    '—'],
    ['Vitamin D',               '0mcg',    '0%'],
    ['Calcium',                 '17.7mg',  '1%'],
    ['Iron',                    '0.9mg',   '5%'],
    ['Potassium',               '33.1mg',  '1%'],
  ],
  note: '* % Daily Value based on a 2,000 calorie diet. Values are for Magic Balls only.',
}

const BALLS_AUS = {
  subtitle: 'Magic Balls — Serving: About 20–21 pcs (23.7g) · 3 Servings per pack',
  serving: [
    { val: '23.7g',    key: 'Serving' },
    { val: '87 Kcal',  key: 'Per Serving' },
    { val: '369 Kcal', key: 'Per 100g' },
  ],
  headers: ['Nutrient', 'Per Serving', 'Per 100g'],
  rows: [
    ['Energy',         '365 KJ / 87 Kcal',    '1545 KJ / 369 Kcal'],
    ['Protein',        '2.1g',                 '8.9g'],
    ['Fat, Total',     '0.1g',                 '0.6g'],
    ['— Saturated',    '0g',                   '0g'],
    ['Carbohydrate',   '19.43g',               '82g'],
    ['— Sugars',       '0.47g',                '2.1g'],
    ['Sodium',         '73mg',                  '310mg'],
  ],
  note: '** Average quantity. Serving per package: 3. Values are for Magic Balls only.',
}

/* ── Shared magic-balls ingredients ── */
const BALLS_ING_EN  = 'Whole Wheat Flour (Atta) 80%, Maize Starch, Iodized Salt, Baking Powder as Raising Agent (INS500(ii)), Rice Bran Oil or Cotton Seed Oil — Non Hydrogenated.'
const BALLS_ING_FR  = 'Farine de blé entier (Atta) 80 %, amidon de maïs, sel iodé, poudre à pâte comme agent levant (INS500(ii)), huile de son de riz ou huile de graines de coton – non hydrogénée.'
const BALLS_ING_AR  = 'دقيق القمح الكامل (أتا) 80٪، نشا الذرة، ملح مدعم باليود، مسحوق الخبز كمادة رافعة (INS500(ii))، زيت نخالة الأرز أو زيت بذور القطن – غير مهدرج.'

const ALLERGEN_EN  = 'Contains: Wheat Gluten. Processed on machinery that also processes Peanuts, Tree Nuts, Wheat, Soy, Sesame, Mustard and Milk (Dairy Products).'
const ALLERGEN_FR  = 'Contient : Gluten de blé. Traité sur des machines traitant également arachides, noix, blé, soja, sésame, moutarde et lait.'
const ALLERGEN_AR  = 'يحتوي على: غلوتين القمح. تمت معالجته على آلات تعالج أيضاً الفول السوداني والمكسرات والقمح وفول الصويا والسمسم والخردل والحليب.'
const INS_NOTE_EN  = '*Above numbers refer to the International Numbering System for food additives (INS).'
const INS_NOTE_FR  = '*Les chiffres ci-dessus se réfèrent au système de numérotation international pour les additifs alimentaires (INS).'
const INS_NOTE_AR  = '*(INS) الأرقام تستند إلى نظام الترقيم الدولي للإضافات الغذائية.'

/* ════════════════════════════════════════════════════════════════ */
export const FLAVORS = [
  /* ── 1. Cream 'N' Onion ─────────────────────────────────────── */
  {
    slug:       'cream-onion',
    name:       "Cream 'N' Onion",
    subtitle:   'Classic creamy indulgence',
    emoji:      '🧅',
    num:        '01 / 05',
    accent:     '#7DBD00',
    accentDark: '#3D6B00',
    heroBg:     'linear-gradient(160deg, #001800 0%, #1E4800 55%, #001A00 100%)',
    cardBg:     'linear-gradient(130deg, #0D2200, #1E4800)',
    shadowColor:'rgba(125,189,0,0.2)',
    shadowHover:'rgba(125,189,0,0.38)',
    stripe:     '#A8D400',
    flavorTag:  '🧅 Whole Wheat Ready-to-Fry Balls',
    badges: ['🌾 Whole Wheat', '✅ No Maida', '🧅 Seasoning Included', '🏠 Made in India'],
    buyUrl:    'https://www.shareatfoods.com/products/minimoz-creamn-onion',
    buyLabel:  '🛒 Buy on shareatfoods.com',
    image:      creamOnionImg,
    recipeTitle:'Minimos Cream \'N\' Onion',
    buyTitle:   'Available on your favourite apps',

    nutrition: {
      india: [
        BALLS_INDIA,
        {
          subtitle: "Per 100g — Cream 'N' Onion Seasoning",
          serving: [
            { val: '100g',      key: 'Serving' },
            { val: '275 Kcal',  key: 'Energy' },
            { val: '6g',        key: 'Protein' },
          ],
          headers: ['Nutrient', 'Seasoning / 100g', '% RI'],
          rows: [
            ['Energy',              '275 Kcal (1150 KJ)', '13.72 (13.69)'],
            ['Protein',             '6g',                 '12.00'],
            ['Total Carbohydrates', '56g',                '21.54'],
            ['Total Sugar',         '73g',                '81.11'],
            ['Total Fat',           '3g',                 '4.29'],
            ['Saturated Fat',       '0g',                 '0.00'],
            ['Sodium (Salt)',       '7410mg (18.82)',      '308.75 (313.6)'],
          ],
          note: '* Approximate values. % RI based on an average adult (8400 KJ / 2000 Kcal).',
        },
      ],
      us: [
        BALLS_US,
        {
          subtitle: "Cream 'N' Onion Seasoning — Per Serving (About ½ tbsp / 1.66g)",
          serving: [
            { val: '1.66g',    key: 'Serving Size' },
            { val: '4 Kcal',   key: 'Calories' },
            { val: '3',        key: 'Servings/Pack' },
          ],
          headers: ['Nutrient', 'Per Serving', '% Daily Value'],
          rows: [
            ['Total Fat',               '0g',    '0%'],
            ['— Saturated Fat',         '0g',    '0%'],
            ['— Trans Fat',             '0g',    '—'],
            ['Cholesterol',             '0mg',   '0%'],
            ['Sodium',                  '120mg', '5%'],
            ['Total Carbohydrate',      '1g',    '0%'],
            ['— Dietary Fiber',         '0g',    '0%'],
            ['— Total Sugars',          '1g',    '—'],
            ['— Includes Added Sugars', '1g',    '2%'],
            ['Protein',                 '0g',    '0%'],
            ['Vitamin D',               '0mcg',  '0%'],
            ['Calcium',                 '1mg',   '0%'],
            ['Iron',                    '0.1mg', '1%'],
            ['Potassium',               '5mg',   '0%'],
          ],
          note: '* % Daily Value based on a 2,000 calorie diet.',
        },
      ],
      aus: [
        BALLS_AUS,
        {
          subtitle: "Cream 'N' Onion Seasoning — Serving: About ½ tbsp (1.3g)",
          serving: [
            { val: '1.3g',     key: 'Serving' },
            { val: '4 Kcal',   key: 'Per Serving' },
            { val: '273 Kcal', key: 'Per 100g' },
          ],
          headers: ['Nutrient', 'Per Serving', 'Per 100g'],
          rows: [
            ['Energy',         '16.7 KJ / 4 Kcal',   '1141.9 KJ / 272.8 Kcal'],
            ['Protein',        '0.1g',                '5.9g'],
            ['Total Fat',      '0g',                  '2.8g'],
            ['— Saturated',    '0g',                  '0.4g'],
            ['Carbohydrate',   '0.9g',                '56g'],
            ['— Sugars',       '0.6g',                '38.6g'],
            ['Sodium',         '123mg',               '7410.3mg'],
          ],
          note: '** Average quantity. Serving per package: 3.',
        },
      ],
    },

    ingredients: {
      en: {
        balls:     BALLS_ING_EN,
        seasoning: "Cream 'N' Onion Seasoning: Sugar, Salt, Onion, Milk Solids, Cheese Powder, Maize Starch, Dehydrated Leaves, Acidity Regulator (INS330), Edible Vegetable Fat (Palm Fat), Anti-caking agent (INS221), Flavour Enhancers (INS627 & INS631) and Antioxidant (INS391), Nature-identical flavouring substances.",
        allergen:  '⚠️ Contains: Wheat Gluten, Milk. ' + ALLERGEN_EN,
        insNote:   INS_NOTE_EN,
      },
      fr: {
        balls:     BALLS_ING_FR,
        seasoning: "Assaisonnement Crème 'N' Oignon : Sucre, Sel, Oignon, Solides de lait, Poudre de fromage, Amidon de maïs, Feuilles déshydratées, Régulateur d'acidité (INS330), Graisse végétale comestible (Graisse de palme), Agent anti-agglomérant (INS221), Améliorateurs de saveur (INS627 et INS631) et Antioxydant (INS391), Substances aromatisantes de nature identique.",
        allergen:  '⚠️ Contient : Gluten de blé, lait. ' + ALLERGEN_FR,
        insNote:   INS_NOTE_FR,
      },
      ar: {
        balls:     BALLS_ING_AR,
        seasoning: 'تتبيلة كريمة \'ن\' بصل: سكر، ملح، بصل، مواد صلبة من الحليب، مسحوق الجبن، نشا الذرة، أوراق مجففة، منظم الحموضة (INS330)، دهون نباتية صالحة للأكل (دهون النخيل)، عامل مضاد للتكتل (INS221)، معززات النكهة (INS627 و INS631) ومضاد أكسدة (INS391)، مواد نكهة مماثلة للطبيع.',
        allergen:  '⚠️ ' + ALLERGEN_AR,
        insNote:   INS_NOTE_AR,
      },
    },
  },

  /* ── 2. Pizza Seasoning ─────────────────────────────────────── */
  {
    slug:       'pizza',
    name:       'Pizza Seasoning',
    subtitle:   'Bold Italian pizza flavour',
    emoji:      '🍕',
    num:        '02 / 05',
    accent:     '#00B4CC',
    accentDark: '#001A1E',
    heroBg:     'linear-gradient(160deg, #001A1E 0%, #003A44 55%, #001A22 100%)',
    cardBg:     'linear-gradient(130deg, #001A1E, #003A44)',
    shadowColor:'rgba(0,180,204,0.2)',
    shadowHover:'rgba(0,180,204,0.38)',
    stripe:     '#00B4CC',
    flavorTag:  '🍕 Pizza Flavour Seasoning Inside',
    badges: ['🌾 Whole Wheat', '✅ No Maida', '🍕 Pizza Seasoning Inside', '🏠 Made in India'],
    buyUrl:    'https://www.shareatfoods.com',
    buyLabel:  '🛒 Buy Now',
    image:      pizzaImg,
    recipeTitle:'Minimos Pizza Seasoning',
    buyTitle:   'Get yours now',

    nutrition: {
      india: [{ ...BALLS_INDIA, note: '* Approximate values. % RI based on an average adult (8400 KJ / 2000 Kcal). Seasoning nutrition varies by flavour.' }],
      us:    [BALLS_US],
      aus:   [BALLS_AUS],
    },

    ingredients: {
      en: {
        balls:     BALLS_ING_EN,
        seasoning: 'Pizza Seasoning: Sugar, Salt, Spices, Flavour Enhancers (INS627 & INS631), Acidity Regulator (INS330), Edible Vegetable Fat (Palm Fat), Anti-caking agent (INS221), Antioxidant (INS391), Nature-identical flavouring substances.',
        allergen:  '⚠️ ' + ALLERGEN_EN,
        insNote:   INS_NOTE_EN,
      },
      fr: {
        balls:     BALLS_ING_FR,
        seasoning: "Assaisonnement Pizza : Sucre, sel, épices, améliorateurs de saveur (INS627 et INS631), régulateur d'acidité (INS330), graisse végétale comestible (graisse de palme), agent anti-agglomérant (INS221), antioxydant (INS391), substances aromatisantes de nature identique.",
        allergen:  '⚠️ ' + ALLERGEN_FR,
        insNote:   INS_NOTE_FR,
      },
      ar: {
        balls:     BALLS_ING_AR,
        seasoning: 'تتبيلة البيتزا: سكر، ملح، توابل، معززات النكهة (INS627 و INS631)، منظم الحموضة (INS330)، دهون نباتية (دهون النخيل)، عامل مضاد للتكتل (INS221)، مضاد أكسدة (INS391)، مواد نكهة مماثلة للطبيع.',
        allergen:  '⚠️ ' + ALLERGEN_AR,
        insNote:   INS_NOTE_AR,
      },
    },
  },

  /* ── 3. Toofani Peri-Peri ───────────────────────────────────── */
  {
    slug:       'peri-peri',
    name:       'Toofani Peri-Peri',
    subtitle:   'Fiery African heat',
    emoji:      '🌶️',
    num:        '03 / 05',
    accent:     '#D4820A',
    accentDark: '#1A0800',
    heroBg:     'linear-gradient(160deg, #1A0800 0%, #3D1E00 55%, #1A0D00 100%)',
    cardBg:     'linear-gradient(130deg, #1A0A00, #3D1E00)',
    shadowColor:'rgba(212,130,10,0.2)',
    shadowHover:'rgba(212,130,10,0.4)',
    stripe:     '#D4820A',
    flavorTag:  '🌶️ Peri-Peri Flavour Sprinkle Inside',
    badges: ['🌾 Whole Wheat', '✅ No Maida', '🌶️ Peri-Peri Sprinkle Inside', '🏠 Made in India'],
    buyUrl:    'https://www.shareatfoods.com',
    buyLabel:  '🛒 Buy Now',
    image:      periPeriImg,
    recipeTitle:'Minimos Toofani Peri-Peri',
    buyTitle:   'Get yours now',

    nutrition: {
      india: [BALLS_INDIA],
      us:    [BALLS_US],
      aus:   [BALLS_AUS],
    },

    ingredients: {
      en: {
        balls:     BALLS_ING_EN,
        seasoning: 'Peri-Peri Sprinkle: Sugar, Salt, Spices, Flavour Enhancers (INS627 & INS631), Acidity Regulator (INS330), Edible Vegetable Fat (Palm Fat), Anti-caking agent (INS221), Antioxidant (INS391), Nature-identical flavouring substances.',
        allergen:  '⚠️ ' + ALLERGEN_EN,
        insNote:   INS_NOTE_EN,
      },
      fr: {
        balls:     BALLS_ING_FR,
        seasoning: "Assaisonnement Peri-Peri : Sucre, sel, épices, améliorateurs de saveur (INS627 et INS631), régulateur d'acidité (INS330), graisse végétale comestible (graisse de palme), agent anti-agglomérant (INS221), antioxydant (INS391), substances aromatisantes de nature identique.",
        allergen:  '⚠️ ' + ALLERGEN_FR,
        insNote:   INS_NOTE_FR,
      },
      ar: {
        balls:     BALLS_ING_AR,
        seasoning: 'رشة بيري بيري: سكر، ملح، توابل، معززات النكهة (INS627 و INS631)، منظم الحموضة (INS330)، دهون نباتية (دهون النخيل)، عامل مضاد للتكتل (INS221)، مضاد أكسدة (INS391)، مواد نكهة مماثلة للطبيع.',
        allergen:  '⚠️ ' + ALLERGEN_AR,
        insNote:   INS_NOTE_AR,
      },
    },
  },

  /* ── 4. Lemon Chilli ────────────────────────────────────────── */
  {
    slug:       'lemon-chilli',
    name:       'Lemon Chilli',
    subtitle:   'Zesty, tangy & hot',
    emoji:      '🍋',
    num:        '04 / 05',
    accent:     '#C8A000',
    accentDark: '#1A1200',
    heroBg:     'linear-gradient(160deg, #1A1000 0%, #3A2A00 55%, #1A1200 100%)',
    cardBg:     'linear-gradient(130deg, #1A1200, #3A2A00)',
    shadowColor:'rgba(200,160,0,0.2)',
    shadowHover:'rgba(200,160,0,0.4)',
    stripe:     '#D4B800',
    flavorTag:  '🍋 Lemon Chilli Flavour Seasoning Inside',
    badges: ['🌾 Whole Wheat', '✅ No Maida', '🍋 Lemon Chilli Seasoning Inside', '🏠 Made in India'],
    buyUrl:    'https://www.shareatfoods.com',
    buyLabel:  '🛒 Buy Now',
    image:      lemonChilliImg,
    recipeTitle:'Minimos Lemon Chilli',
    buyTitle:   'Get yours now',

    nutrition: {
      india: [BALLS_INDIA],
      us:    [BALLS_US],
      aus:   [BALLS_AUS],
    },

    ingredients: {
      en: {
        balls:     BALLS_ING_EN,
        seasoning: 'Lemon Chilli Seasoning: Sugar, Salt, Spices, Flavour Enhancers (INS627 & INS631), Acidity Regulator (INS330), Edible Vegetable Fat (Palm Fat), Anti-caking agent (INS221), Antioxidant (INS391), Nature-identical flavouring substances.',
        allergen:  '⚠️ ' + ALLERGEN_EN,
        insNote:   INS_NOTE_EN,
      },
      fr: {
        balls:     BALLS_ING_FR,
        seasoning: "Assaisonnement Citron Piment : Sucre, sel, épices, améliorateurs de saveur (INS627 et INS631), régulateur d'acidité (INS330), graisse végétale comestible (graisse de palme), agent anti-agglomérant (INS221), antioxydant (INS391), substances aromatisantes de nature identique.",
        allergen:  '⚠️ ' + ALLERGEN_FR,
        insNote:   INS_NOTE_FR,
      },
      ar: {
        balls:     BALLS_ING_AR,
        seasoning: 'تتبيلة الليمون والفلفل: سكر، ملح، توابل، معززات النكهة (INS627 و INS631)، منظم الحموضة (INS330)، دهون نباتية (دهون النخيل)، عامل مضاد للتكتل (INS221)، مضاد أكسدة (INS391)، مواد نكهة مماثلة للطبيع.',
        allergen:  '⚠️ ' + ALLERGEN_AR,
        insNote:   INS_NOTE_AR,
      },
    },
  },

  /* ── 5. Juicy Tomato ────────────────────────────────────────── */
  {
    slug:       'juicy-tomato',
    name:       'Juicy Tomato',
    subtitle:   'Rich, tangy tomato burst',
    emoji:      '🍅',
    num:        '05 / 05',
    accent:     '#E02020',
    accentDark: '#1A0000',
    heroBg:     'linear-gradient(160deg, #1A0000 0%, #4A0808 55%, #1A0000 100%)',
    cardBg:     'linear-gradient(130deg, #1A0000, #4A0808)',
    shadowColor:'rgba(224,32,32,0.2)',
    shadowHover:'rgba(224,32,32,0.4)',
    stripe:     '#E02020',
    flavorTag:  '🍅 Juicy Tomato Flavour Seasoning Inside',
    badges: ['🌾 Whole Wheat', '✅ No Maida', '🍅 Juicy Tomato Seasoning Inside', '🏠 Made in India'],
    buyUrl:    'https://www.shareatfoods.com',
    buyLabel:  '🛒 Buy Now',
    image:      juicyTomatoImg,
    recipeTitle:'Minimos Juicy Tomato',
    buyTitle:   'Get yours now',

    nutrition: {
      india: [BALLS_INDIA],
      us:    [BALLS_US],
      aus:   [BALLS_AUS],
    },

    ingredients: {
      en: {
        balls:     BALLS_ING_EN,
        seasoning: 'Juicy Tomato Seasoning: Sugar, Salt, Spices, Flavour Enhancers (INS627 & INS631), Acidity Regulator (INS330), Edible Vegetable Fat (Palm Fat), Anti-caking agent (INS221), Antioxidant (INS391), Nature-identical flavouring substances.',
        allergen:  '⚠️ ' + ALLERGEN_EN,
        insNote:   INS_NOTE_EN,
      },
      fr: {
        balls:     BALLS_ING_FR,
        seasoning: "Assaisonnement Tomate Juteuse : Sucre, sel, épices, améliorateurs de saveur (INS627 et INS631), régulateur d'acidité (INS330), graisse végétale comestible (graisse de palme), agent anti-agglomérant (INS221), antioxydant (INS391), substances aromatisantes de nature identique.",
        allergen:  '⚠️ ' + ALLERGEN_FR,
        insNote:   INS_NOTE_FR,
      },
      ar: {
        balls:     BALLS_ING_AR,
        seasoning: 'تتبيلة الطماطم العصيرية: سكر، ملح، توابل، معززات النكهة (INS627 و INS631)، منظم الحموضة (INS330)، دهون نباتية (دهون النخيل)، عامل مضاد للتكتل (INS221)، مضاد أكسدة (INS391)، مواد نكهة مماثلة للطبيع.',
        allergen:  '⚠️ ' + ALLERGEN_AR,
        insNote:   INS_NOTE_AR,
      },
    },
  },
]

export const FLAVOR_MAP = Object.fromEntries(FLAVORS.map(f => [f.slug, f]))
