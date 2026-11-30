/**
 * Erasmus Meal Planner - Validated Week 11 Menu (Bergamo v30.0)
 * Semaine du 30/11 au 06/12 : 4 soirs (départ vendredi matin, retour dimanche soir).
 * Finir la mozzarella, la pancetta (reste au congélateur) et les 7 œufs. Congélateur : steak haché.
 * Courses Carrefour Market : 2 pommes de terre, 1 courgette, lentilles en boîte, céréales (~6 € total).
 */

const RECIPES_DB = [
  {
    id: "steak-hache-pizzaiola-pdt",
    name: "Steak haché à la pizzaiola, mozzarella & pommes de terre sautées",
    category: "Viandes & Poêlées",
    prepTime: 20,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent"],
    ingredients: [
      { name: "Steak haché (congélateur)", amount: 1, unit: "pièce", rayon: "Boucherie & Poisson", bought: false },
      { name: "Mozzarella (reste, ½ boule)", amount: 1, unit: "demi-boule", rayon: "Crémerie & Fromages", bought: false },
      { name: "Pommes de terre (patate)", amount: 2, unit: "pièces", rayon: "Fruits & Légumes", bought: true },
      { name: "Passata (stock)", amount: 150, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 2, unit: "gousses", rayon: "Fruits & Légumes", bought: false },
      { name: "Origan (stock)", amount: 1, unit: "pincée", rayon: "Épicerie & Féculents", bought: false }
    ],
    steps: [
      "1. Couper les pommes de terre en petits dés (1 cm), les faire dorer 12-15 min dans une poêle avec un filet d'huile, couvercle les 5 premières minutes. Ajouter 1 gousse d'ail écrasée à la fin, saler.",
      "2. Dans une autre poêle, saisir le steak haché 2 min de chaque côté (il peut être cuit directement surgelé, 1-2 min de plus).",
      "3. Ajouter autour la passata, l'autre gousse d'ail écrasée, l'origan, sel et poivre. Laisser mijoter 5 min.",
      "4. Poser la moitié de la mozzarella en morceaux sur le steak, couvrir 2 min pour qu'elle fonde. Servir avec les pommes de terre."
    ],
    bergamoTip: "Garde l'autre moitié de la mozza dans son eau, au frigo, pour demain. ~35 g de protéines."
  },
  {
    id: "frittata-courgette-mozzarella",
    name: "Frittata courgette & mozzarella",
    category: "Légumineuses & Œufs",
    prepTime: 20,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Légumes", "Végétarien"],
    ingredients: [
      { name: "Œufs (stock, 3 sur 7)", amount: 3, unit: "pièces", rayon: "Crémerie & Fromages", bought: false },
      { name: "Mozzarella (reste, ½ boule)", amount: 1, unit: "demi-boule", rayon: "Crémerie & Fromages", bought: false },
      { name: "Courgette", amount: 1, unit: "pièce", rayon: "Fruits & Légumes", bought: true },
      { name: "Fromage râpé (stock)", amount: 2, unit: "C. à soupe", rayon: "Crémerie & Fromages", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false }
    ],
    steps: [
      "1. Faire sauter la courgette en fines rondelles 6-7 min dans un filet d'huile avec l'ail écrasé, jusqu'à ce qu'elle dore.",
      "2. Battre les 3 œufs avec le fromage râpé, sel et poivre. Verser sur la courgette, feu doux.",
      "3. Parsemer la mozzarella en morceaux, couvrir et cuire 6-8 min à feu doux jusqu'à ce que le dessus soit pris."
    ],
    bergamoTip: "~32 g de protéines."
  },
  {
    id: "carbonara-pancetta",
    name: "Pâtes carbonara à la pancetta",
    category: "Pâtes & Riz",
    prepTime: 15,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent"],
    ingredients: [
      { name: "Pancetta (reste, ~50 g)", amount: 50, unit: "g", rayon: "Boucherie & Poisson", bought: false },
      { name: "Œufs (stock, 2 entiers + 1 jaune)", amount: 3, unit: "pièces", rayon: "Crémerie & Fromages", bought: false },
      { name: "Fromage râpé (stock)", amount: 4, unit: "C. à soupe", rayon: "Crémerie & Fromages", bought: false },
      { name: "Pâtes (stock)", amount: 100, unit: "g", rayon: "Épicerie & Féculents", bought: false }
    ],
    steps: [
      "1. Cuire 100 g de pâtes à l'eau bouillante salée.",
      "2. Dans un bol, battre 2 œufs + 1 jaune avec le fromage râpé et beaucoup de poivre.",
      "3. Faire dorer la pancetta 3-4 min à sec dans une poêle, puis couper le feu.",
      "4. Égoutter les pâtes en gardant un demi-verre d'eau de cuisson. Les verser dans la poêle (hors du feu), ajouter le mélange œufs-fromage et 2-3 C. à soupe d'eau de cuisson, mélanger vite : ça doit devenir crémeux, pas brouillé."
    ],
    bergamoTip: "Si la pancetta n'est pas finie lundi soir, congèle le reste et garde ~50 g au frigo pour ce soir. ~40 g de protéines."
  },
  {
    id: "lentilles-tomate-curry-oeuf-riz",
    name: "Lentilles à la tomate & au curry, œuf au plat, riz",
    category: "Légumineuses & Œufs",
    prepTime: 20,
    cost: "€",
    servings: 1,
    tags: ["Protéine", "Féculent", "Végétarien"],
    ingredients: [
      { name: "Lentilles en boîte 400 g (lenticchie)", amount: 1, unit: "boîte", rayon: "Épicerie & Féculents", bought: true },
      { name: "Œuf (stock, le dernier)", amount: 1, unit: "pièce", rayon: "Crémerie & Fromages", bought: false },
      { name: "Passata (stock)", amount: 150, unit: "g", rayon: "Épicerie & Féculents", bought: false },
      { name: "Ail (stock)", amount: 1, unit: "gousse", rayon: "Fruits & Légumes", bought: false },
      { name: "Curry (stock)", amount: 1, unit: "C. à café", rayon: "Épicerie & Féculents", bought: false },
      { name: "Riz (stock)", amount: 70, unit: "g", rayon: "Épicerie & Féculents", bought: false }
    ],
    steps: [
      "1. Cuire 70 g de riz à l'eau bouillante salée.",
      "2. Faire revenir l'ail écrasé et le curry 30 secondes dans un filet d'huile, ajouter la passata et les lentilles égouttées et rincées. Saler, laisser mijoter 8-10 min jusqu'à ce que ce soit épais (pas une soupe).",
      "3. Cuire l'œuf au plat dans une petite poêle et le poser sur les lentilles. Servir avec le riz."
    ],
    bergamoTip: "~31 g de protéines."
  }
];

function getRecipeById(id) {
  return RECIPES_DB.find(r => r.id === id);
}

const CURRENT_REAL_WEEK_MENU = {
  lundi: { midi: null, soir: "steak-hache-pizzaiola-pdt" },
  mardi: { midi: null, soir: "frittata-courgette-mozzarella" },
  mercredi: { midi: null, soir: "carbonara-pancetta" },
  jeudi: { midi: null, soir: "lentilles-tomate-curry-oeuf-riz" },
  vendredi: { midi: null, soir: null },
  samedi: { midi: null, soir: null },
  dimanche: { midi: null, soir: null }
};

const EXTRA_GROCERY_ITEMS = [
  { name: "Céréales du matin (Extra chocolat & noisettes)", amount: 1, unit: "paquet", rayon: "Petit-déjeuner & Goûter" }
];
