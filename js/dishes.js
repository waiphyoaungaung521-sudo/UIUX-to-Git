/**
 * dishes.js
 * Central menu data and a reusable card-rendering helper shared by the
 * homepage (featured dishes) and the full menu page.
 */

var YUXUAN_DISHES = [
  {
    id: "har-gow",
    name: "Crystal Shrimp Dumplings",
    category: "Dim Sum",
    price: 7,
    rating: 4.8,
    image: "images/shrimp.jpg",
    description:
      "Whole shrimp folded in a translucent wheat-starch wrapper, pleated by hand and steamed to order.",
    ingredients: ["Shrimp", "Bamboo shoot", "Wheat starch", "Chive"],
    featured: true,
  },
  {
    id: "xiao-long-bao",
    name: "Soup Dumplings",
    category: "Dim Sum",
    price: 13,
    rating: 4.9,
    image: "images/xiaolongbao.jpg",
    description:
      "Simmered pork broth set into aspic, sealed inside a delicate skin with a twenty-fold crown.",
    ingredients: ["Pork", "Ginger broth", "Scallion", "Aged vinegar"],
    featured: true,
  },
  {
    id: "char-siu-bao",
    name: "Roast Pork Buns",
    category: "Dim Sum",
    price: 10,
    rating: 4.6,
    image: "images/porkbun.jpg",
    description:
      "Pillow-soft steamed buns filled with honey-glazed char siu pork and a whisper of hoisin.",
    ingredients: ["Char siu pork", "Steamed bun", "Hoisin glaze"],
  },
  {
    id: "peking-duck",
    name: "Peking Duck",
    category: "Roast & BBQ",
    price: 27,
    rating: 5.0,
    image: "images/pekduck.jpg",
    description:
      "Air-dried and wood-roasted whole, carved tableside with mandarin pancakes and house hoisin.",
    ingredients: ["Whole duck", "Mandarin pancake", "Scallion", "Cucumber", "Hoisin"],
    featured: true,
  },
  {
    id: "char-siu",
    name: "Honey Char Siu",
    category: "Roast & BBQ",
    price: 21,
    rating: 4.7,
    image: "images/charsiu.jpg",
    description:
      "Pork collar marinated overnight and roasted over charcoal until the honey glaze lacquers dark.",
    ingredients: ["Pork collar", "Honey glaze", "Five-spice"],
  },
  {
    id: "crispy-duck",
    name: "Crispy Roast Duck",
    category: "Roast & BBQ",
    price: 21,
    rating: 4.8,
    image: "images/cripsyduck.jpg",
    description:
      "Half duck roasted for shattering skin, served sliced with plum sauce and five-spice salt.",
    ingredients: ["Duck", "Plum sauce", "Five-spice salt"],
  },
  {
    id: "kung-pao-chicken",
    name: "Kung Pao Chicken",
    category: "Main Courses",
    price: 22,
    rating: 4.5,
    image: "images/kungpaochick.jpg",
    description:
      "Diced chicken thigh wok-tossed with peanuts, dried chili and a numbing hit of Sichuan pepper.",
    ingredients: ["Chicken", "Peanuts", "Dried chili", "Sichuan peppercorn"],
    featured: true,
  },
  {
    id: "mapo-tofu",
    name: "Mapo Tofu",
    category: "Main Courses",
    price: 18,
    rating: 4.6,
    image: "images/mapo.jpg",
    description:
      "Silken tofu simmered in a fiery, tongue-tingling sauce of doubanjiang and minced pork.",
    ingredients: ["Silken tofu", "Ground pork", "Doubanjiang", "Sichuan peppercorn"],
  },
  {
    id: "sweet-sour-pork",
    name: "Sweet & Sour Pork",
    category: "Main Courses",
    price: 21,
    rating: 4.4,
    image: "images/sweetpork.jpg",
    description:
      "Battered pork loin fried to a crackle and tossed with pineapple in a bright vinegar glaze.",
    ingredients: ["Pork loin", "Bell pepper", "Pineapple", "Rice vinegar"],
  },
  {
    id: "steamed-fish",
    name: "Steamed Whole Fish",
    category: "Seafood",
    price: 18,
    rating: 4.9,
    image: "images/fish.jpg",
    description:
      "Live fish steamed with ginger and scallion, finished tableside with hot soy and sesame oil.",
    ingredients: ["Whole fish", "Ginger", "Scallion", "Light soy"],
  },
  {
    id: "salt-pepper-prawns",
    name: "Salt & Pepper Prawns",
    category: "Seafood",
    price: 27,
    rating: 4.7,
    image: "images/salt.jpg",
    description:
      "Shell-on tiger prawns fried to a crisp and tossed with garlic, chili and five-spice salt.",
    ingredients: ["Tiger prawns", "Garlic", "Chili", "Five-spice salt"],
  },
  {
    id: "braised-abalone",
    name: "Braised Abalone",
    category: "Seafood",
    price: 32,
    rating: 4.9,
    image: "images/brase.jpg",
    description:
      "Whole abalone braised slowly in oyster sauce and shiitake until the texture turns to silk.",
    ingredients: ["Abalone", "Oyster sauce", "Shiitake"],
    featured: true,
  },
  {
    id: "mango-sago",
    name: "Mango Pomelo Sago",
    category: "Dessert",
    price: 12,
    rating: 4.6,
    image: "images/mango.jpg",
    description:
      "Chilled mango puree with pomelo pearls and sago in a light coconut cream.",
    ingredients: ["Mango", "Pomelo", "Sago pearl", "Coconut cream"],
  },
  {
    id: "sesame-balls",
    name: "Sesame Glutinous Rice Balls",
    category: "Dessert",
    price: 9,
    rating: 4.5,
    image: "images/sea.jpg",
    description:
      "Warm, chewy rice balls filled with dark, nutty black sesame paste.",
    ingredients: ["Glutinous rice", "Black sesame paste"],
  },
  {
    id: "jasmine-tea",
    name: "Jasmine Silver Needle Tea",
    category: "Beverages",
    price: 8,
    rating: 4.8,
    image: "images/jasmine.jpg",
    description:
      "Hand-scented silver needle buds, brewed tableside in a clay pot.",
    ingredients: ["Jasmine tea leaves"],
  },
  {
    id: "osmanthus-wine",
    name: "Osmanthus Wine",
    category: "Beverages",
    price: 14,
    rating: 4.6,
    image: "images/flower.jpg",
    description:
      "Warm rice wine steeped with osmanthus blossom, gently sweet and fragrant.",
    ingredients: ["Osmanthus flower", "Rice wine"],
  },
];

var YUXUAN_CATEGORIES = [
  "All",
  "Dim Sum",
  "Roast & BBQ",
  "Main Courses",
  "Seafood",
  "Dessert",
  "Beverages",
];

/**
 * Builds the star-rating SVG markup for a given numeric rating (0-5).
 */
function yuxuanStarIcon() {
  return (
    '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
    '<path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z"/>' +
    "</svg>"
  );
}

/**
 * Returns the HTML markup for a single dish card.
 * @param {Object} dish
 * @returns {string}
 */
function renderDishCard(dish) {
  var ingredientItems = dish.ingredients
    .map(function (ing) {
      return "<li>" + ing + "</li>";
    })
    .join("");

  return (
    '<article class="dish-card reveal" data-category="' +
    dish.category +
    '" data-dish-id="' +
    dish.id +
    '" role="button" tabindex="0" aria-haspopup="dialog" aria-label="View details for ' +
    dish.name +
    '">' +
    '<div class="dish-media">' +
    '<img src="' +
    dish.image +
    '" alt="' +
    dish.name +
    ', a ' +
    dish.category.toLowerCase() +
    ' dish" loading="lazy" width="640" height="480">' +
    '<span class="dish-category-tag">' +
    dish.category +
    "</span>" +
    "</div>" +
    '<div class="dish-body">' +
    '<div class="dish-title-row">' +
    "<h3>" +
    dish.name +
    "</h3>" +
    '<span class="dish-price">$' +
    dish.price +
    "</span>" +
    "</div>" +
    '<div class="dish-rating">' +
    yuxuanStarIcon() +
    "<span>" +
    dish.rating.toFixed(1) +
    " / 5</span>" +
    "</div>" +
    '<p class="dish-description">' +
    dish.description +
    "</p>" +
    '<ul class="dish-ingredients">' +
    ingredientItems +
    "</ul>" +
    "</div>" +
    "</article>"
  );
}

/**
 * Finds a dish by its id. Returns undefined if not found.
 * @param {string} id
 * @returns {Object|undefined}
 */
function yuxuanGetDishById(id) {
  return YUXUAN_DISHES.filter(function (dish) {
    return dish.id === id;
  })[0];
}