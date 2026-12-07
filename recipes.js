/**
 * Erasmus Meal Planner - Validated Week 12 Menu (Bergamo v31.0)
 * Semaine du 07/12 au 13/12 : semaine normale + lundi midi et mardi midi à la maison.
 * Congélateur : poulet, cordons bleus, bâtonnets de poisson. Stock : thon, ratatouille, épinards, pois chiches.
 * Courses Carrefour Market : œufs (6), riz, mozzarella, ricotta, jambon cuit, crème, 4 courgettes, tomates cerises, haricots rouges, piadine, Grana Padano râpé (~16,30 € total).
 */

const RECIPES_DB = [
  {
    id: "salade-pates-thon-tomates-cerises",
    name: "Salade de pâtes au thon & tomates cerises",
    category: "Pâtes & Riz",
    prepTime: 15,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent", "À emporter"],
    ingredients: [
      { name: "Thon en boîte (stock)", amount: 1, unit: "boîte", rayon: "Épicerie & Féculents", bought: false },
      { name: "Tomates cerises (pomodorini) 250 g", amount: 1, unit: "barquette", rayon: "Fruits & Légumes", bought: true },
      { name: "Pâtes (stock)", amount: 100, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Origan (stock)", amount: 1, unit: "pincée", rayon: "Épicerie & Féculents", bought: false }
    ],
    steps: [
      "1. Cuire 100 g de pâtes courtes à l'eau bouillante salée, les égoutter et les passer sous l'eau froide.",
      "2. Couper une poignée de tomates cerises en deux, égoutter le thon.",
      "3. Mélanger pâtes, thon et tomates avec un filet d'huile d'olive, sel, poivre et origan."
    ],
    bergamoTip: "Se transporte très bien dans un Tupperware. Garde le reste des tomates cerises pour dimanche. ~28 g de protéines."
  },
  {
    id: "poulet-curry-creme-riz",
    name: "Poulet au curry & à la crème, riz",
    category: "Viandes & Poêlées",
    prepTime: 20,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent"],
    ingredients: [
      { name: "Blanc de poulet (congélateur)", amount: 150, unit: "g", rayon: "Boucherie & Poisson", bought: false },
      { name: "Crème liquide (panna da cucina) 200 ml", amount: 1, unit: "brique", rayon: "Crémerie & Fromages", bought: true },
      { name: "Riz 1 kg (riso)", amount: 1, unit: "paquet", rayon: "Épicerie & Féculents", bought: true },
      { name: "Curry (stock)", amount: 1, unit: "C. à café", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false }
    ],
    steps: [
      "1. Décongeler le poulet le matin au frigo. Cuire 70 g de riz à l'eau bouillante salée.",
      "2. Couper le poulet en dés, le faire dorer 5-6 min dans un filet d'huile avec l'ail écrasé.",
      "3. Ajouter le curry, mélanger 30 s, puis la moitié de la crème (100 ml). Saler, laisser épaissir 3-4 min. Servir sur le riz."
    ],
    bergamoTip: "Garde l'autre moitié de la crème au frigo : elle ne resservira pas cette semaine, utilise-la dans les 3-4 jours (pâtes, œufs). ~38 g de protéines."
  },
  {
    id: "pates-ricotta-epinards-ail",
    name: "Pâtes ricotta-épinards à l'ail",
    category: "Pâtes & Riz",
    prepTime: 15,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent", "Légumes", "Végétarien"],
    ingredients: [
      { name: "Ricotta 250 g", amount: 1, unit: "pot", rayon: "Crémerie & Fromages", bought: true },
      { name: "Épinards surgelés (stock)", amount: 2, unit: "palets", rayon: "Surgelés", bought: false },
      { name: "Fromage râpé italien (Grana Padano grattugiato) 100 g", amount: 1, unit: "sachet", rayon: "Crémerie & Fromages", bought: true },
      { name: "Pâtes (stock)", amount: 100, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false }
    ],
    steps: [
      "1. Cuire 100 g de pâtes à l'eau bouillante salée.",
      "2. Faire revenir l'ail écrasé dans un filet d'huile, ajouter les épinards et cuire 5 min jusqu'à ce qu'ils soient bien secs.",
      "3. Hors du feu, ajouter la moitié de la ricotta (125 g), 2 C. à soupe de fromage râpé et un peu d'eau de cuisson. Mélanger avec les pâtes, poivrer."
    ],
    bergamoTip: "Se réchauffe bien. Garde l'autre moitié de la ricotta pour dimanche midi. ~24 g de protéines."
  },
  {
    id: "cordons-bleus-ratatouille",
    name: "Cordons bleus & ratatouille",
    category: "Viandes & Poêlées",
    prepTime: 15,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Légumes"],
    ingredients: [
      { name: "Cordons bleus (congélateur)", amount: 2, unit: "pièces", rayon: "Boucherie & Poisson", bought: false },
      { name: "Ratatouille (stock)", amount: 1, unit: "portion", rayon: "Épicerie & Féculents", bought: false }
    ],
    steps: [
      "1. Cuire les cordons bleus à la poêle dans un filet d'huile, 5-6 min de chaque côté à feu moyen.",
      "2. Réchauffer la ratatouille dans une petite casserole. Servir ensemble."
    ],
    bergamoTip: "~30 g de protéines."
  },
  {
    id: "pois-chiches-courgette-epinards-riz",
    name: "Pois chiches poêlés à l'ail, courgette & épinards, riz",
    category: "Légumineuses & Œufs",
    prepTime: 20,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent", "Légumes", "Végétarien"],
    ingredients: [
      { name: "Pois chiches en boîte (stock)", amount: 1, unit: "boîte", rayon: "Épicerie & Féculents", bought: false },
      { name: "Courgette", amount: 1, unit: "pièce", rayon: "Fruits & Légumes", bought: true },
      { name: "Épinards surgelés (stock)", amount: 2, unit: "palets", rayon: "Surgelés", bought: false },
      { name: "Fromage râpé (Grana, du sachet)", amount: 2, unit: "C. à soupe", rayon: "Crémerie & Fromages", bought: false },
      { name: "Riz (du paquet)", amount: 70, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false }
    ],
    steps: [
      "1. Cuire 70 g de riz à l'eau bouillante salée.",
      "2. Faire dorer la courgette en dés 6-7 min dans un filet d'huile avec l'ail écrasé.",
      "3. Ajouter les pois chiches égouttés et rincés et les épinards, poêler 5 min. Saler, poivrer.",
      "4. Servir sur le riz avec le fromage râpé dessus."
    ],
    bergamoTip: "~27 g de protéines."
  },
  {
    id: "pates-carbonara-courgette",
    name: "Pâtes à la carbonara de courgette",
    category: "Pâtes & Riz",
    prepTime: 20,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent", "Légumes", "Végétarien"],
    ingredients: [
      { name: "Boîte de 6 œufs frais", amount: 1, unit: "boîte", rayon: "Crémerie & Fromages", bought: true },
      { name: "Courgette", amount: 1, unit: "pièce", rayon: "Fruits & Légumes", bought: true },
      { name: "Fromage râpé (Grana, du sachet)", amount: 4, unit: "C. à soupe", rayon: "Crémerie & Fromages", bought: false },
      { name: "Pâtes (stock)", amount: 100, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false }
    ],
    steps: [
      "1. Cuire 100 g de pâtes à l'eau bouillante salée.",
      "2. Faire bien dorer la courgette en fines rondelles 8 min dans un filet d'huile avec l'ail écrasé.",
      "3. Battre 2 œufs avec le fromage râpé et beaucoup de poivre.",
      "4. Égoutter les pâtes en gardant un demi-verre d'eau de cuisson, les verser sur la courgette hors du feu, ajouter les œufs et 2-3 C. à soupe d'eau de cuisson, mélanger vite pour que ce soit crémeux."
    ],
    bergamoTip: "2 œufs sur 6. ~27 g de protéines."
  },
  {
    id: "batonnets-poisson-semoule-courgette",
    name: "Bâtonnets de poisson pané, semoule & courgette à l'ail et à l'origan",
    category: "Poissons",
    prepTime: 15,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent", "Légumes"],
    ingredients: [
      { name: "Bâtonnets de poisson pané (congélateur)", amount: 6, unit: "pièces", rayon: "Boucherie & Poisson", bought: false },
      { name: "Courgette", amount: 1, unit: "pièce", rayon: "Fruits & Légumes", bought: true },
      { name: "Semoule (stock)", amount: 70, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false },
      { name: "Origan (stock)", amount: 1, unit: "pincée", rayon: "Épicerie & Féculents", bought: false }
    ],
    steps: [
      "1. Cuire les bâtonnets à la poêle dans un filet d'huile, 3-4 min de chaque côté.",
      "2. Faire dorer la courgette en dés 6-7 min avec l'ail écrasé et l'origan.",
      "3. Verser 70 ml d'eau bouillante salée sur la semoule, couvrir 5 min, égrainer avec un filet d'huile."
    ],
    bergamoTip: "~25 g de protéines."
  },
  {
    id: "haricots-rouges-tomate-riz",
    name: "Haricots rouges à la tomate, à l'ail & à l'origan, riz",
    category: "Légumineuses & Œufs",
    prepTime: 20,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent", "Végétarien"],
    ingredients: [
      { name: "Haricots rouges en boîte (fagioli rossi) 400 g", amount: 1, unit: "boîte", rayon: "Épicerie & Féculents", bought: true },
      { name: "Passata (stock)", amount: 150, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Fromage râpé (Grana, du sachet)", amount: 3, unit: "C. à soupe", rayon: "Crémerie & Fromages", bought: false },
      { name: "Riz (du paquet)", amount: 70, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false },
      { name: "Origan (stock)", amount: 1, unit: "pincée", rayon: "Épicerie & Féculents", bought: false }
    ],
    steps: [
      "1. Cuire 70 g de riz à l'eau bouillante salée.",
      "2. Faire revenir l'ail écrasé 30 s dans un filet d'huile, ajouter la passata, les haricots égouttés et rincés et l'origan. Saler, laisser mijoter 8-10 min jusqu'à ce que ce soit épais (pas une soupe).",
      "3. Servir sur le riz avec beaucoup de fromage râpé."
    ],
    bergamoTip: "~20 g de protéines, le fromage râpé aide à monter."
  },
  {
    id: "piadina-pizza-jambon-mozzarella",
    name: "Piadine façon pizza : passata, jambon, mozzarella & origan",
    category: "Viandes & Poêlées",
    prepTime: 15,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent"],
    ingredients: [
      { name: "Piadine (paquet de 3)", amount: 1, unit: "paquet", rayon: "Boulangerie", bought: true },
      { name: "Jambon cuit (prosciutto cotto) 120 g", amount: 1, unit: "barquette", rayon: "Boucherie & Poisson", bought: true },
      { name: "Mozzarella 125 g", amount: 1, unit: "boule", rayon: "Crémerie & Fromages", bought: true },
      { name: "Passata (stock)", amount: 100, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Origan (stock)", amount: 1, unit: "pincée", rayon: "Épicerie & Féculents", bought: false }
    ],
    steps: [
      "1. Poser une piadina dans une poêle à feu moyen, sans huile.",
      "2. Étaler 2-3 C. à soupe de passata, la moitié du jambon (de la moitié de barquette prévue), la moitié de la mozzarella en morceaux, origan.",
      "3. Couvrir 4-5 min jusqu'à ce que la mozzarella fonde et que le dessous soit croustillant. Recommencer avec la 2e piadina."
    ],
    bergamoTip: "2 piadine ce soir (60 g de jambon en tout), garde la 3e et le reste du jambon pour dimanche. ~32 g de protéines."
  },
  {
    id: "oeufs-brouilles-ricotta-epinards-piadina",
    name: "Œufs brouillés ricotta-épinards dans une piadina",
    category: "Légumineuses & Œufs",
    prepTime: 15,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Légumes", "Végétarien"],
    ingredients: [
      { name: "Œufs (de la boîte de 6)", amount: 2, unit: "pièces", rayon: "Crémerie & Fromages", bought: false },
      { name: "Ricotta (reste, 125 g)", amount: 1, unit: "demi-pot", rayon: "Crémerie & Fromages", bought: false },
      { name: "Épinards surgelés (stock)", amount: 2, unit: "palets", rayon: "Surgelés", bought: false },
      { name: "Piadina (la dernière du paquet)", amount: 1, unit: "pièce", rayon: "Boulangerie", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false }
    ],
    steps: [
      "1. Faire revenir l'ail et les épinards 5 min dans un filet d'huile jusqu'à ce qu'ils soient secs.",
      "2. Ajouter les 2 œufs battus avec la ricotta, sel et poivre. Remuer à feu doux jusqu'à ce que ce soit crémeux.",
      "3. Réchauffer la piadina 1 min à la poêle, garnir et rouler."
    ],
    bergamoTip: "~30 g de protéines."
  },
  {
    id: "riz-saute-jambon-oeufs-courgette",
    name: "Riz sauté au jambon, œufs & courgette",
    category: "Pâtes & Riz",
    prepTime: 20,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent", "Légumes"],
    ingredients: [
      { name: "Jambon cuit (reste, ~60 g)", amount: 60, unit: "g", rayon: "Boucherie & Poisson", bought: false },
      { name: "Œufs (de la boîte de 6)", amount: 2, unit: "pièces", rayon: "Crémerie & Fromages", bought: false },
      { name: "Courgette", amount: 1, unit: "pièce", rayon: "Fruits & Légumes", bought: true },
      { name: "Tomates cerises (reste)", amount: 1, unit: "poignée", rayon: "Fruits & Légumes", bought: false },
      { name: "Riz (du paquet)", amount: 70, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false }
    ],
    steps: [
      "1. Cuire 70 g de riz à l'eau bouillante salée, bien égoutter.",
      "2. Faire dorer la courgette en dés 6 min dans un filet d'huile avec l'ail, ajouter le jambon en lanières 1 min.",
      "3. Pousser sur le côté, brouiller les 2 œufs dans la poêle, puis ajouter le riz et les tomates cerises coupées. Sauter 2-3 min à feu vif, saler, poivrer."
    ],
    bergamoTip: "~28 g de protéines."
  }
];

function getRecipeById(id) {
  return RECIPES_DB.find(r => r.id === id);
}

const CURRENT_REAL_WEEK_MENU = {
  lundi: { midi: "salade-pates-thon-tomates-cerises", soir: "poulet-curry-creme-riz" },
  mardi: { midi: "pates-ricotta-epinards-ail", soir: "cordons-bleus-ratatouille" },
  mercredi: { midi: null, soir: "pois-chiches-courgette-epinards-riz" },
  jeudi: { midi: null, soir: "pates-carbonara-courgette" },
  vendredi: { midi: null, soir: "batonnets-poisson-semoule-courgette" },
  samedi: { midi: "haricots-rouges-tomate-riz", soir: "piadina-pizza-jambon-mozzarella" },
  dimanche: { midi: "oeufs-brouilles-ricotta-epinards-piadina", soir: "riz-saute-jambon-oeufs-courgette" }
};

const EXTRA_GROCERY_ITEMS = [];
