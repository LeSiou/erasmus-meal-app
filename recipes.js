/**
 * Erasmus Meal Planner - Validated Week 13 Menu (Bergamo v32.0)
 * Semaine du 14/12 au 18/12 : 5 soirs + mardi midi (départ samedi matin pour 3 semaines, tout le frais est fini vendredi).
 * Sans congélateur ni passata. Stock : fromage râpé, pâtes, riz, semoule, curry.
 * Courses Carrefour Market : œufs (6), mozzarella, jambon cuit, tortellini, tomates cerises, 3 courgettes, 4 pommes de terre, lentilles, céréales (~15,05 € total).
 */

const RECIPES_DB = [
  {
    "id": "pates-mozzarella-tomates-cerises",
    "name": "Pâtes à la mozzarella & aux tomates cerises",
    "category": "Pâtes & Riz",
    "prepTime": 15,
    "cost": "€",
    "servings": 1,
    "tags": [
      "Protéine",
      "Féculent",
      "Végétarien"
    ],
    "ingredients": [
      {
        "name": "Mozzarella 125 g",
        "amount": 1,
        "unit": "boule",
        "rayon": "Crémerie & Fromages",
        "bought": true
      },
      {
        "name": "Tomates cerises (pomodorini) 250 g",
        "amount": 1,
        "unit": "barquette",
        "rayon": "Fruits & Légumes",
        "bought": true
      },
      {
        "name": "Pâtes (stock)",
        "amount": 100,
        "unit": "g",
        "rayon": "Épicerie & Féculents",
        "bought": false
      },
      {
        "name": "Ail (stock)",
        "amount": 1,
        "unit": "gousse",
        "rayon": "Fruits & Légumes",
        "bought": false
      },
      {
        "name": "Origan (stock)",
        "amount": 1,
        "unit": "pincée",
        "rayon": "Épicerie & Féculents",
        "bought": false
      }
    ],
    "steps": [
      "1. Cuire 100 g de pâtes à l'eau bouillante salée.",
      "2. Faire revenir l'ail écrasé et un tiers des tomates cerises coupées en deux 4-5 min dans un filet d'huile.",
      "3. Ajouter les pâtes et un peu d'eau de cuisson. Hors du feu, mélanger avec la mozzarella en dés et l'origan. Saler, poivrer."
    ],
    "bergamoTip": "Garde le reste des tomates cerises pour mardi midi et jeudi. ~34 g de protéines."
  },
  {
    "id": "salade-semoule-lentilles-oeufs",
    "name": "Salade de semoule aux lentilles, œufs durs & tomates cerises",
    "category": "Légumineuses & Œufs",
    "prepTime": 15,
    "cost": "€",
    "servings": 1,
    "tags": [
      "Protéine",
      "Féculent",
      "À emporter",
      "Végétarien"
    ],
    "ingredients": [
      {
        "name": "Lentilles en boîte (lenticchie) 400 g",
        "amount": 1,
        "unit": "boîte",
        "rayon": "Épicerie & Féculents",
        "bought": true
      },
      {
        "name": "Boîte de 6 œufs frais",
        "amount": 1,
        "unit": "boîte",
        "rayon": "Crémerie & Fromages",
        "bought": true
      },
      {
        "name": "Tomates cerises (reste)",
        "amount": 1,
        "unit": "poignée",
        "rayon": "Fruits & Légumes",
        "bought": false
      },
      {
        "name": "Semoule (stock)",
        "amount": 70,
        "unit": "g",
        "rayon": "Épicerie & Féculents",
        "bought": false
      },
      {
        "name": "Jus de citron (stock)",
        "amount": 1,
        "unit": "C. à soupe",
        "rayon": "Épicerie & Féculents",
        "bought": false
      }
    ],
    "steps": [
      "1. Cuire 2 œufs 10 min à l'eau bouillante, les passer sous l'eau froide et les écaler.",
      "2. Verser 70 ml d'eau bouillante salée sur la semoule, couvrir 5 min, égrainer.",
      "3. Égoutter et rincer les lentilles, en prendre la moitié. Mélanger avec la semoule, les tomates cerises coupées, un filet d'huile, le jus de citron, sel et poivre. Ajouter les œufs coupés."
    ],
    "bergamoTip": "Se mange froide, à préparer lundi soir. 2 œufs sur 6. Garde l'autre moitié des lentilles au frigo dans un récipient fermé pour mercredi. ~27 g de protéines."
  },
  {
    "id": "poelee-pdt-jambon-courgette",
    "name": "Poêlée de pommes de terre, jambon & courgette à l'ail",
    "category": "Viandes & Poêlées",
    "prepTime": 20,
    "cost": "€",
    "servings": 1,
    "tags": [
      "Protéine",
      "Féculent",
      "Légumes"
    ],
    "ingredients": [
      {
        "name": "Jambon cuit (prosciutto cotto) 120 g",
        "amount": 1,
        "unit": "barquette",
        "rayon": "Boucherie & Poisson",
        "bought": true
      },
      {
        "name": "Pommes de terre",
        "amount": 2,
        "unit": "pièces",
        "rayon": "Fruits & Légumes",
        "bought": true
      },
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "rayon": "Fruits & Légumes",
        "bought": true
      },
      {
        "name": "Fromage râpé (stock)",
        "amount": 3,
        "unit": "C. à soupe",
        "rayon": "Crémerie & Fromages",
        "bought": false
      },
      {
        "name": "Ail (stock)",
        "amount": 1,
        "unit": "gousse",
        "rayon": "Fruits & Légumes",
        "bought": false
      }
    ],
    "steps": [
      "1. Couper les pommes de terre en petits dés (1 cm). Les cuire 12 min à couvert dans un filet d'huile, en remuant.",
      "2. Ajouter la courgette en dés et l'ail écrasé, cuire 6 min à découvert pour que ça dore.",
      "3. Ajouter tout le jambon en lanières 1-2 min. Saler peu, poivrer, parsemer de fromage râpé."
    ],
    "bergamoTip": "Coupe les dés bien petits, sinon la cuisson dépasse 20 min. ~33 g de protéines."
  },
  {
    "id": "lentilles-curry-courgette-oeuf-riz",
    "name": "Lentilles poêlées au curry & à la courgette, œuf au plat, riz",
    "category": "Légumineuses & Œufs",
    "prepTime": 20,
    "cost": "€",
    "servings": 1,
    "tags": [
      "Protéine",
      "Féculent",
      "Légumes",
      "Végétarien"
    ],
    "ingredients": [
      {
        "name": "Lentilles (reste, demi-boîte)",
        "amount": 1,
        "unit": "demi-boîte",
        "rayon": "Épicerie & Féculents",
        "bought": false
      },
      {
        "name": "Œuf (de la boîte de 6)",
        "amount": 1,
        "unit": "pièce",
        "rayon": "Crémerie & Fromages",
        "bought": false
      },
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "rayon": "Fruits & Légumes",
        "bought": true
      },
      {
        "name": "Riz (stock)",
        "amount": 70,
        "unit": "g",
        "rayon": "Épicerie & Féculents",
        "bought": false
      },
      {
        "name": "Curry (stock)",
        "amount": 1,
        "unit": "C. à café",
        "rayon": "Épicerie & Féculents",
        "bought": false
      },
      {
        "name": "Fromage râpé (stock)",
        "amount": 2,
        "unit": "C. à soupe",
        "rayon": "Crémerie & Fromages",
        "bought": false
      },
      {
        "name": "Ail (stock)",
        "amount": 1,
        "unit": "gousse",
        "rayon": "Fruits & Légumes",
        "bought": false
      }
    ],
    "steps": [
      "1. Cuire 70 g de riz à l'eau bouillante salée.",
      "2. Faire dorer la courgette en dés 6-7 min dans un filet d'huile avec l'ail écrasé. Ajouter le curry et les lentilles, poêler 3-4 min, saler.",
      "3. Cuire l'œuf au plat à côté. Servir les lentilles sur le riz, avec l'œuf et le fromage râpé dessus."
    ],
    "bergamoTip": "1 œuf : il en reste 3 pour vendredi. ~27 g de protéines."
  },
  {
    "id": "tortellini-ail-tomates-cerises",
    "name": "Tortellini à l'ail, tomates cerises & fromage râpé",
    "category": "Pâtes & Riz",
    "prepTime": 10,
    "cost": "€",
    "servings": 1,
    "tags": [
      "Protéine",
      "Féculent"
    ],
    "ingredients": [
      {
        "name": "Tortellini frais 250 g",
        "amount": 1,
        "unit": "paquet",
        "rayon": "Épicerie & Féculents",
        "bought": true
      },
      {
        "name": "Tomates cerises (reste)",
        "amount": 1,
        "unit": "poignée",
        "rayon": "Fruits & Légumes",
        "bought": false
      },
      {
        "name": "Fromage râpé (stock)",
        "amount": 3,
        "unit": "C. à soupe",
        "rayon": "Crémerie & Fromages",
        "bought": false
      },
      {
        "name": "Ail (stock)",
        "amount": 1,
        "unit": "gousse",
        "rayon": "Fruits & Légumes",
        "bought": false
      }
    ],
    "steps": [
      "1. Faire revenir l'ail écrasé et le reste des tomates cerises 4-5 min dans un filet d'huile.",
      "2. Cuire tout le paquet de tortellini à l'eau bouillante salée selon le temps indiqué (2-3 min).",
      "3. Les égoutter, les mélanger aux tomates avec un peu d'eau de cuisson, puis ajouter le fromage râpé et du poivre."
    ],
    "bergamoTip": "Finis le paquet et les tomates cerises. ~33 g de protéines."
  },
  {
    "id": "omelette-fromage-courgette-pdt",
    "name": "Omelette au fromage, courgette & pommes de terre sautées à l'ail",
    "category": "Légumineuses & Œufs",
    "prepTime": 20,
    "cost": "€",
    "servings": 1,
    "tags": [
      "Protéine",
      "Féculent",
      "Légumes",
      "Végétarien"
    ],
    "ingredients": [
      {
        "name": "Œufs (de la boîte de 6)",
        "amount": 3,
        "unit": "pièces",
        "rayon": "Crémerie & Fromages",
        "bought": false
      },
      {
        "name": "Pommes de terre",
        "amount": 2,
        "unit": "pièces",
        "rayon": "Fruits & Légumes",
        "bought": true
      },
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "rayon": "Fruits & Légumes",
        "bought": true
      },
      {
        "name": "Fromage râpé (stock)",
        "amount": 4,
        "unit": "C. à soupe",
        "rayon": "Crémerie & Fromages",
        "bought": false
      },
      {
        "name": "Ail (stock)",
        "amount": 1,
        "unit": "gousse",
        "rayon": "Fruits & Légumes",
        "bought": false
      }
    ],
    "steps": [
      "1. Couper les pommes de terre en petits dés, les cuire 12 min à couvert dans un filet d'huile, en remuant.",
      "2. Ajouter la courgette en dés et l'ail écrasé, cuire 6 min à découvert. Réserver dans l'assiette.",
      "3. Battre les 3 derniers œufs avec le fromage râpé et du poivre. Cuire l'omelette 2-3 min dans la même poêle, plier et servir."
    ],
    "bergamoTip": "Les 6 œufs sont finis : vérifie qu'il ne reste rien de frais au frigo avant de partir samedi matin. ~30 g de protéines."
  }
];

function getRecipeById(id) {
  return RECIPES_DB.find(r => r.id === id);
}

const CURRENT_REAL_WEEK_MENU = {
  "lundi": {
    "midi": null,
    "soir": "pates-mozzarella-tomates-cerises"
  },
  "mardi": {
    "midi": "salade-semoule-lentilles-oeufs",
    "soir": "poelee-pdt-jambon-courgette"
  },
  "mercredi": {
    "midi": null,
    "soir": "lentilles-curry-courgette-oeuf-riz"
  },
  "jeudi": {
    "midi": null,
    "soir": "tortellini-ail-tomates-cerises"
  },
  "vendredi": {
    "midi": null,
    "soir": "omelette-fromage-courgette-pdt"
  },
  "samedi": {
    "midi": null,
    "soir": null
  },
  "dimanche": {
    "midi": null,
    "soir": null
  }
};

const EXTRA_GROCERY_ITEMS = [
  {
    "name": "Céréales du matin (Extra chocolat & noisettes)",
    "amount": 1,
    "unit": "paquet",
    "rayon": "Petit-déjeuner & Goûter"
  }
];
