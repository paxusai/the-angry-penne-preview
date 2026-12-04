/* =====================================================================
   The Angry Penne · site data
   Every fact below carries its source. Nothing here is invented.
   - MENU + PRICES come from the menus the restaurant posted on its own
     Facebook page (facebook.com/chefnchan):
       · Dinner menu, posted 15 June 2022 (2 pages)
       · Lunch menu "Il Pranzo", posted 18 April 2024
     They are the newest menus the page has published. Confirm current
     prices with the restaurant before launch (see VERIFICATION.md).
   - PHOTOS (assets/img/fb-*.jpg) were posted by the restaurant on Facebook.
   - price: a number (15) shows as "$15"; a string "4/5" shows as "$4 / $5";
     leave it out and the dish shows "Ask for price".
   Last checked: 4 Dec 2026.
   ===================================================================== */
window.AP = {
  name: "The Angry Penne",
  tagline: "Chef-run Italian kitchen · Saipan",
  phone: "+16702873245",
  phoneDisplay: "(670) 287-3245",                       // Google Business profile; Facebook page's WhatsApp button
  facebook: "https://www.facebook.com/chefnchan/",      // Linked as the website on Google Maps
  messenger: "https://m.me/chefnchan",
  address: {
    line1: "Victoria Plaza, Second Floor",
    line2: "Capitol Hill, Saipan, MP 96950",           // As written on Google Maps (see VERIFICATION.md)
    plus: "6P89+4V Saipan",
    entrance: "Around the left-hand side of the building, then up the stairs" // Wanderlog
  },
  geo: { lat: 15.2153331, lng: 145.719685 },
  mapsPlace: "https://www.google.com/maps/place/The+Angry+Penne/@15.2153331,145.719685,17z/data=!4m6!3m5!1s0x66d8b1884abfd2e1:0x28ce84a7e52ab78a!8m2!3d15.2153331!4d145.719685",
  mapsDir: "https://www.google.com/maps/dir/?api=1&destination=15.2153331%2C145.719685",
  mapsEmbed: "https://maps.google.com/maps?q=15.2153331,145.719685&z=17&output=embed",

  /* The menus the prices come from (shown in the menu note) */
  menus: [
    { name: "Dinner menu", date: "15 June 2022", url: "https://www.facebook.com/photo/?fbid=530823175436365" },
    { name: "Lunch menu (Il Pranzo)", date: "18 April 2024", url: "https://www.facebook.com/photo/?fbid=958395402952880" }
  ],

  /* Hours in Saipan time (ChST, UTC+10) — Google Maps, checked 4 Dec 2026.
     day: 0 = Sunday … 6 = Saturday. "24:00" = midnight close. */
  hours: [
    { day: 0, sessions: [{ name: "Lunch", open: "11:00", close: "14:00" }, { name: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 1, sessions: [{ name: "Lunch", open: "11:00", close: "14:00" }, { name: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 2, sessions: [] },
    { day: 3, sessions: [{ name: "Lunch", open: "11:00", close: "14:00" }, { name: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 4, sessions: [{ name: "Lunch", open: "11:00", close: "14:00" }, { name: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 5, sessions: [{ name: "Lunch", open: "11:00", close: "14:00" }, { name: "Late dinner", open: "17:00", close: "24:00" }] },
    { day: 6, sessions: [{ name: "Lunch", open: "11:00", close: "14:00" }, { name: "Late dinner", open: "17:00", close: "24:00" }] }
  ],

  sections: [
    { id: "pasta", name: "Fresh pasta", blurb: "Every pasta on the dinner menu is made fresh.", img: "assets/img/fb-mushroom-tagliatelle.jpg" },
    { id: "pizza", name: "Brick-oven pizza", blurb: "Five pies, plus toppings to build your own.", img: "assets/img/fb-pizza.jpg" },
    { id: "starters", name: "Appetizers", blurb: "Salad, bread and a mac n' cheese guests rave about.", img: "assets/img/fb-caesar.jpg" },
    { id: "lunch", name: "Il Pranzo · lunch", blurb: "The lunch menu: pastas and sandwiches.", img: null },
    { id: "drinks", name: "Beverages", blurb: "Soft drinks, beer and house wine by the glass.", img: null },
    { id: "extras", name: "Ask about", blurb: "Not on the printed menu, but guests mention them.", img: null }
  ],

  /* source: where the dish and price come from. */
  items: [
    /* ---- Pasta · dinner menu, 15 Jun 2022 ---- */
    { id: "penne-arrabbiata", name: "Penne Arrabbiata", section: "pasta", price: 15, tags: ["spicy"],
      desc: "Fresh pasta, spicy tomato sauce, roasted local chili peppers, garlic confit, basil. The angry penne itself.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "linguine-of-prawns", name: "Linguine of Prawns", section: "pasta", price: 19, tags: ["seafood", "favorite"],
      desc: "Fresh pasta, pan-seared prawns, clams, seafood bouillabaisse reduction, fresh dill. The dish Google reviewers mention most.",
      img: "assets/img/fb-linguine-prawns.jpg", source: "House dinner menu, Facebook, Jun 2022" },
    { id: "mushroom-tagliatelle", name: "Mushroom Tagliatelle", section: "pasta", price: 16, tags: ["favorite"],
      desc: "Fresh pasta, mushrooms three ways, shaved parmesan, lemon zest.",
      img: "assets/img/fb-mushroom-tagliatelle.jpg", source: "House dinner menu, Facebook, Jun 2022" },
    { id: "lasagna-al-ragu", name: "Lasagna al Ragù", section: "pasta", price: 18, tags: ["favorite"],
      desc: "Fresh pasta sheets, beef brisket and pork ragù, mozzarella, basil, house-made ricotta.",
      img: "assets/img/fb-lasagna.jpg", source: "House dinner menu, Facebook, Jun 2022" },
    { id: "bucatini-carbonara", name: "Bucatini Carbonara", section: "pasta", price: 16, tags: [],
      desc: "Fresh pasta, crispy pancetta, egg yolks, parmesan, freshly cracked black pepper.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "spaghetti-meatballs", name: "Spaghetti & Meatballs", section: "pasta", price: 18, tags: [],
      desc: "Fresh pasta, beef and pork meatballs, tomato sauce, basil, grated parmesan.",
      img: "assets/img/fb-meatballs.jpg", source: "House dinner menu, Facebook, Jun 2022" },

    /* ---- Pizza · dinner menu, 15 Jun 2022 ---- */
    { id: "margherita", name: "Margherita", section: "pizza", price: 15, tags: [],
      desc: "Fresh mozzarella, parmesan, tomato sauce, basil, extra virgin olive oil.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "pepperoni", name: "Pepperoni", section: "pizza", price: 15, tags: [],
      desc: "Pepperoni, mozzarella, parmesan, tomato sauce.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "di-joana", name: "Di Joana", section: "pizza", price: 16, tags: [],
      desc: "Fresh mushrooms, confit tomatoes, basil, white sauce.",
      // Photo: the restaurant's own "Mushroom pizza" post (Facebook, 3 Apr 2022); Di Joana is the menu's mushroom pizza
      img: "assets/img/fb-pizza.jpg", source: "House dinner menu, Facebook, Jun 2022" },
    { id: "chicken-pesto-ranch", name: "Chicken Pesto Ranch", section: "pizza", price: 16, tags: [],
      desc: "Roasted chicken, mozzarella, basil pesto, house-made ranch dressing.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "calzone", name: "Calzone", section: "pizza", price: 15, tags: ["share"],
      desc: "House-made ricotta, mozzarella, parmesan, basil, marinara sauce.",
      img: "assets/img/fb-calzone.jpg", source: "House dinner menu, Facebook, Jun 2022" },
    { id: "topping-meat", name: "Add a meat topping", section: "pizza", price: 3, tags: [],
      desc: "Italian sausage, pepperoni, smoked ham, roasted chicken or anchovies.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "topping-veg", name: "Add a veggie topping", section: "pizza", price: 2, tags: [],
      desc: "Mushrooms, roasted peppers, fried eggplant, red onions, black olives, confit tomato or garlic.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },

    /* ---- Appetizers · dinner menu, 15 Jun 2022 ---- */
    { id: "caesar-salad", name: "Caesar Salad", section: "starters", price: 12, tags: [],
      desc: "Local lettuce, confit tomatoes, fried shallots, shaved parmesan, house-made dressing.",
      img: "assets/img/fb-caesar.jpg", source: "House dinner menu, Facebook, Jun 2022" },
    { id: "rosemary-garlic-bread", name: "Rosemary Garlic Bread", section: "starters", price: 8, tags: ["share"],
      desc: "Fermented dough, confit garlic spread, fresh rosemary, sea salt. With marinara or truffle butter.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "fusilli-mac", name: "Fusilli Mac n' Cheese", section: "starters", price: 12, tags: ["favorite"],
      desc: "Fresh pasta, smoked gouda and aged cheddar cream sauce, toasted bread crumbs, grated parmesan.",
      img: null, source: "House dinner menu, Facebook, Jun 2022" },

    /* ---- Lunch · "Il Pranzo", 18 Apr 2024 (the menu lists names and prices only) ---- */
    { id: "fettuccine-chicken-alfredo", name: "Fettuccine Chicken Alfredo", section: "lunch", price: 17, tags: [],
      desc: "Pasta, on the lunch menu.", img: null, source: "Lunch menu (Il Pranzo), Facebook, Apr 2024" },
    { id: "linguine-seafood-pesto", name: "Linguine Seafood Pesto", section: "lunch", price: 18, tags: ["seafood"],
      desc: "Pasta, on the lunch menu.", img: null, source: "Lunch menu (Il Pranzo), Facebook, Apr 2024" },
    { id: "chicken-parmesan", name: "Chicken Parmesan", section: "lunch", price: 16, tags: [],
      desc: "Sandwich, on the lunch menu.", img: null, source: "Lunch menu (Il Pranzo), Facebook, Apr 2024" },
    { id: "pastrami-melt", name: "Pastrami Melt", section: "lunch", price: 18, tags: [],
      // Description and photo from the restaurant's own Pastrami Melt post (Facebook, 28 Jun 2023)
      desc: "Pastrami brined and smoked in-house, Swiss cheese, pickles, red onion, mustard and dill on sourdough.",
      img: "assets/img/fb-pastrami-melt.jpg", source: "Lunch menu (Il Pranzo), Facebook, Apr 2024; dish post, Jun 2023" },
    { id: "chicken-caesar", name: "Chicken Caesar", section: "lunch", price: 15, tags: [],
      desc: "Sandwich, on the lunch menu. A Tripadvisor reviewer's lunch pick.", img: null, source: "Lunch menu (Il Pranzo), Facebook, Apr 2024" },
    { id: "tuscan-shrimp", name: "Tuscan Shrimp", section: "lunch", price: 18, tags: ["seafood"],
      desc: "Sandwich, on the lunch menu.", img: null, source: "Lunch menu (Il Pranzo), Facebook, Apr 2024" },

    /* ---- Beverages · dinner menu, 15 Jun 2022 ---- */
    { id: "iced-tea", name: "Iced Tea", section: "drinks", price: 2, tags: [],
      desc: "House iced tea.", img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "soda", name: "Soda", section: "drinks", price: 2, tags: [],
      desc: "Coke, Coke Zero, Sprite, Fanta.", img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "beer", name: "Beer", section: "drinks", price: "4/5", tags: [],
      desc: "Bud Light, Budweiser, Asahi Dry, Corona, Michelob, Stella.", img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "house-white", name: "House white wines", section: "drinks", price: "5/6", tags: [],
      desc: "Pinot grigio, moscato, sauvignon blanc.", img: null, source: "House dinner menu, Facebook, Jun 2022" },
    { id: "house-red", name: "House red wines", section: "drinks", price: 5, tags: [],
      // Photo: red wine at the restaurant's own tables (its Facebook page); which wine is poured isn't stated
      desc: "Cabernet sauvignon, merlot.", img: "assets/img/fb-wine-toast.jpg", imgPos: "48% 12%", thumbZoom: 1.9, source: "House dinner menu, Facebook, Jun 2022" },

    /* ---- Ask about · mentioned by guests, not on the posted menus ---- */
    { id: "tiramisu", name: "Tiramisu", section: "extras", tags: ["pre-order"],
      desc: "Made in limited batches and often sold out. Ask to reserve one when you book.",
      img: null, source: "Google review, 2026" },
    { id: "hot-sauce", name: "Signature hot sauce", section: "extras", tags: ["spicy"],
      desc: "The house hot sauce. Ask for it at the table.",
      img: null, source: "Wanderlog" }
  ],

  /* Sample photos for dishes the restaurant hasn't photographed (none on its Facebook page).
     Free Pexels photos of the same kind of dish, NOT The Angry Penne's food: the menu labels each one
     "Sample photo" and credits the photographer. Replace with the restaurant's own photos when available. */
  samplePhotos: {
    "penne-arrabbiata":           { img: "assets/img/stock-penne-arrabbiata.jpg", by: "mehmetakifarts", url: "https://www.pexels.com/photo/delicious-penne-arrabiata-with-fresh-herbs-36841078/" },
    "bucatini-carbonara":         { img: "assets/img/stock-bucatini-carbonara.jpg", by: "Nadin Sh", url: "https://www.pexels.com/photo/plate-of-pasta-with-egg-20352389/" },
    "margherita":                 { img: "assets/img/stock-margherita.jpg", by: "Nadin Sh", url: "https://www.pexels.com/photo/close-up-of-pizza-18437686/" },
    "pepperoni":                  { img: "assets/img/stock-pepperoni.jpg", by: "Roberto Montoya", url: "https://www.pexels.com/photo/delicious-pepperoni-pizza-on-marble-surface-29829308/" },
    "chicken-pesto-ranch":        { img: "assets/img/stock-chicken-pesto-ranch.jpg", by: "Cup of Couple", url: "https://www.pexels.com/photo/pizza-on-the-plate-8471735/" },
    "topping-meat":               { img: "assets/img/stock-topping-meat.jpg", by: "David Disponett", url: "https://www.pexels.com/photo/pizza-on-a-stainless-plate-10893995/" },
    "topping-veg":                { img: "assets/img/stock-topping-veg.jpg", by: "Shameel mukkath", url: "https://www.pexels.com/photo/pizza-with-green-and-red-bell-pepper-on-top-5175513/" },
    "rosemary-garlic-bread":      { img: "assets/img/stock-rosemary-garlic-bread.jpg", by: "Natalia Olivera", url: "https://www.pexels.com/photo/freshly-baked-rosemary-focaccia-bread-close-up-30666811/" },
    "fusilli-mac":                { img: "assets/img/stock-fusilli-mac.jpg", by: "Valeria Boltneva", url: "https://www.pexels.com/photo/delicious-creamy-mac-and-cheese-in-a-bowl-32083398/" },
    "fettuccine-chicken-alfredo": { img: "assets/img/stock-fettuccine-chicken-alfredo.jpg", by: "Kemal Can", url: "https://www.pexels.com/photo/delicious-creamy-fettuccine-alfredo-pasta-dish-37336687/" },
    "linguine-seafood-pesto":     { img: "assets/img/stock-linguine-seafood-pesto.jpg", by: "thea a", url: "https://www.pexels.com/photo/shrimp-pasta-dish-with-pesto-sauce-5604811/" },
    "chicken-parmesan":           { img: "assets/img/stock-chicken-parmesan.jpg", by: "Nadin Sh", url: "https://www.pexels.com/photo/meat-on-plate-19062756/" },
    "chicken-caesar":             { img: "assets/img/stock-chicken-caesar.jpg", by: "Anthony Rahayel", url: "https://www.pexels.com/photo/close-up-of-gourmet-chicken-sandwich-on-wooden-plate-30350298/" },
    "tuscan-shrimp":              { img: "assets/img/stock-tuscan-shrimp.jpg", by: "Nadin Sh", url: "https://www.pexels.com/photo/colorful-vegetable-and-shrimp-sandwich-on-plate-39528131/" },
    // Beverages and "Ask about" (brand-free photos: the beers and sodas listed are named brands)
    "iced-tea":                   { img: "assets/img/stock-iced-tea.jpg", by: "Shameel mukkath", url: "https://www.pexels.com/photo/cold-drink-with-lemon-slices-11009226/" },
    "soda":                       { img: "assets/img/stock-soda.jpg", by: "Ron Lach", url: "https://www.pexels.com/photo/a-glass-of-iced-cola-8879617/" },
    "beer":                       { img: "assets/img/stock-beer.jpg", by: "Olia Nayda", url: "https://www.pexels.com/photo/close-up-photo-of-beer-in-a-drinking-glass-10818336/" },
    "house-white":                { img: "assets/img/stock-house-white.jpg", by: "Amine Kübranur Çakıroğlu", url: "https://www.pexels.com/photo/elegant-glass-of-white-wine-on-minimalist-table-38560705/" },
    "tiramisu":                   { img: "assets/img/stock-tiramisu.jpg", by: "Valeria Boltneva", url: "https://www.pexels.com/photo/a-piece-of-tiramisu-on-a-plate-27305272/" },
    "hot-sauce":                  { img: "assets/img/stock-hot-sauce.jpg", by: "Wahyu Prabowo", url: "https://www.pexels.com/photo/indonesian-sambal-with-lime-on-wooden-table-37079579/" }
  },

  /* Carousel: dishes guests talk about, all with the restaurant's own photos */
  favorites: ["linguine-of-prawns", "mushroom-tagliatelle", "lasagna-al-ragu", "spaghetti-meatballs", "calzone", "caesar-salad"],

  /* All photos posted by The Angry Penne on facebook.com/chefnchan */
  gallery: [
    { src: "assets/img/fb-holiday-room.jpg", w: 1440, h: 1800, alt: "A candlelit table beside a lit Christmas tree in the orange-walled dining room", cap: "The dining room at Christmas" },
    { src: "assets/img/fb-linguine-prawns.jpg", w: 1440, h: 960, alt: "Sauce spooned over linguine topped with a whole prawn and clams", cap: "Linguine of Prawns" },
    { src: "assets/img/fb-dining-room.jpg", w: 1440, h: 1800, alt: "Plates being set on a long wooden table in the terracotta-walled dining room", cap: "Setting the tables" },
    { src: "assets/img/fb-mushroom-tagliatelle.jpg", w: 1440, h: 960, alt: "Two plates of tagliatelle in a mushroom sauce, each topped with a roasted mushroom", cap: "Mushroom Tagliatelle" },
    { src: "assets/img/fb-flame.jpg", w: 1440, h: 960, alt: "Flames rising from a pan on the kitchen range", cap: "On the line" },
    { src: "assets/img/fb-meatballs.jpg", w: 1440, h: 1800, alt: "Spaghetti twirled onto a ladle over meatballs in tomato sauce", cap: "Spaghetti & Meatballs" },
    { src: "assets/img/fb-candle.jpg", w: 1008, h: 529, alt: "A candle in a glass holder on a table with a red runner", cap: "Candlelight" },
    { src: "assets/img/fb-calzone.jpg", w: 1440, h: 1440, alt: "A blistered calzone with fresh basil and a cup of marinara", cap: "Calzone" },
    { src: "assets/img/fb-baked-alaska.jpg", w: 1440, h: 1440, alt: "A torched meringue dome on a plate dotted with yellow sauce", cap: "Baked Alaska, from a holiday menu" },
    { src: "assets/img/fb-steak.jpg", w: 1440, h: 853, alt: "A thick-cut beef rib with a dark crust over mashed potatoes, with asparagus and tomatoes", cap: "A past special" },
    { src: "assets/img/fb-wine-toast.jpg", w: 1008, h: 529, alt: "Two glasses of red wine raised in a toast across a dinner table", cap: "A toast upstairs" },
    { src: "assets/img/fb-pizza.jpg", w: 1440, h: 1800, alt: "Mushroom pizza on checkered paper with fresh basil", cap: "Mushroom pizza" },
    { src: "assets/img/fb-lasagna.jpg", w: 828, h: 762, alt: "A tray of lasagna topped with melted cheese and fresh herbs", cap: "Lasagna al Ragù" },
    { src: "assets/img/fb-caesar.jpg", w: 818, h: 660, alt: "Caesar salad with tomatoes, fried shallots and a cup of dressing", cap: "Caesar Salad" }
  ],

  ratings: [
    { site: "Google", score: 4.7, of: 5, count: 429, label: "4.7 from 429 reviews", url: "https://www.google.com/maps/place/The+Angry+Penne/@15.2153331,145.719685,17z/data=!4m6!3m5!1s0x66d8b1884abfd2e1:0x28ce84a7e52ab78a!8m2!3d15.2153331!4d145.719685" },
    { site: "Tripadvisor", score: 4.7, of: 5, count: 16, label: "4.7 from 16 reviews (per Wanderlog)", url: "https://www.tripadvisor.com/Restaurant_Review-g609174-d25212862-Reviews-The_Angry_Penne-Garapan_Saipan_Northern_Mariana_Islands.html" },
    { site: "Facebook", score: 100, of: 100, count: 7, pct: true, label: "100% recommend (7 reviews)", url: "https://www.facebook.com/chefnchan/reviews" }
  ],
  topics: [
    { name: "Linguine of Prawns", n: 11 },
    { name: "Wood-fired pizza", n: 9 },
    { name: "Mac and cheese", n: 9 },
    { name: "Mushroom Tagliatelle", n: 8 }
  ]
};
