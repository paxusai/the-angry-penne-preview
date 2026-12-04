# The Angry Penne: what's verified, and what isn't

Research date: 4 December 2026. Every fact on the site traces back to one of the sources below.

## Verified

| Fact | Value used on the site | Source |
|---|---|---|
| Name | The Angry Penne | Google Maps, Facebook |
| Category | Italian restaurant | Google Maps |
| Phone | (670) 287-3245 | Google Maps, Wanderlog, Mindtrip; same number on the Facebook page's WhatsApp button |
| Address | Victoria Plaza, Second Floor, Capitol Hill, Saipan 96950 | Google Maps (wording as listed there) |
| Plus code / pin | 6P89+4V · 15.2153331, 145.719685 | Google Maps |
| Entrance | Around the left-hand side of the building, then upstairs | Wanderlog, plus a guest photo of the stairway |
| Accessibility | No wheelchair-accessible entrance listed | Google Maps |
| Hours | Sun, Mon, Wed, Thu 11 AM–2 PM, 5–9 PM · Fri–Sat 11 AM–2 PM, 5 PM–12 AM · Tue closed | Google Maps (matches Wanderlog) |
| Self-description | "Italian-inspired cuisine! Brick oven pizzas, fresh pastas, and more!" | Facebook intro |
| Services | Curbside pickup; island-wide delivery | Facebook intro |
| Facebook | facebook.com/chefnchan (1.1K followers, 100% recommend from 7 reviews) | Facebook; linked as the website on Google |
| Ratings | Google 4.7 (429 reviews) · Tripadvisor 4.7 (16 reviews) | Google Maps · Wanderlog |
| Top review topics | Linguine of Prawns 11 · Wood-fired pizza 9 · Mac and cheese 9 · Mushroom Tagliatelle 8 | Google Maps review topics |
| Dinner menu and prices | 3 appetizers, 6 pastas, 5 pizzas + toppings, beverages (prices $2–$19) | Menu photos posted on Facebook, **15 June 2022** |
| Lunch menu and prices | "Il Pranzo": 2 pastas, 4 sandwiches ($15–$18) | Menu photo posted on Facebook, **18 April 2024** |
| Past specials | Christmas menu (carpaccio di manzo, tortellini in brodo, spaghetti al tonno, risotto di anatra, panna cotta); Father's Day 16 June 2024 (USDA Prime steak for one to four) | Menu photos posted on Facebook |
| 11-course tasting menu | Planned for Mother's Day 2026; the restaurant was closed that day | Facebook post, 10 May 2026 |
| Farm-to-table | Guest was told the kitchen grows much of its produce locally | Google review, updated 2 June 2026 |

Menu photo links: dinner page 1 https://www.facebook.com/photo/?fbid=530823175436365 · dinner page 2 https://www.facebook.com/photo/?fbid=530823172103032 · lunch https://www.facebook.com/photo/?fbid=958395402952880

An older menu from 6 April 2022 (lower prices, plus a Vongole pizza) and an older to-go menu were also posted; the site uses the newer ones.

## Not verified: confirm with the restaurant before launch

- **Prices are years old.** The newest menus on the Facebook page are from June 2022 (dinner) and April 2024 (lunch). Guest reviews from 2026 mention dishes that are close but not identical (for example "Spaghetti Carbonara" vs. the menu's "Bucatini Carbonara", and "ricotta meatballs"). The site says prices may have changed. Get the current menu before launch and update `assets/js/data.js`.
- **Lunch dishes have no descriptions.** The lunch menu lists names and prices only, so the site doesn't describe them.
- **Tiramisu and the hot sauce** aren't on any posted menu. They come from guest reviews and are listed under "Ask about" with no price.
- **Neighborhood.** Google writes "Capitol Hill". Mindtrip, Yelp and Tripadvisor say Garapan / Coffee Tree Mall, and the Google pin sits beside Coffee Tree Mall and American Memorial Park, which is the Garapan area. Ask the owner which one they want printed.
- **Chef / owner name.** Not published. The site says "chef-run" without naming anyone.
- **Reservations.** There's no online booking system and no published booking policy. The site's form only prepares a request for the guest to phone in or send on Messenger.
- **Email.** None found, so the site has no email link.
- **Instagram.** No account found (@angrypenne is an unrelated private account).
- **Logo.** The header wordmark is my approximation of the sign: a script font plus a redrawn arrow. The real sign is in `assets/img/fb-sign.jpg`; ask the owner for the original logo file.

## Photos

- **17 photos (`assets/img/fb-*.jpg`) were posted by The Angry Penne on its own Facebook page.** They're the restaurant's photos, but get the owner's OK before publishing them on a new site, and ask for the full-resolution originals (Facebook serves at most 1440 px wide).
- **Menu photos from the restaurant (added 5 Dec 2026):**
  - `fb-pizza.jpg` is used for the **Di Joana**. The Facebook post (3 Apr 2022) is captioned "Mushroom pizza", and Di Joana is the only mushroom pizza on the menu. Confirm it's the same pizza.
  - `fb-pastrami-melt.jpg` comes from the restaurant's "Pastrami Melt!" post (28 Jun 2023). The Pastrami Melt's description now uses that post's wording.
- **20 menu photos are sample photos, not the restaurant's food.** None of the restaurant's Facebook photos show these dishes, so `assets/img/stock-*.jpg` are free photos from Pexels of the same kind of dish. Each one is labelled "Sample" on the menu, and the dish's pop-up says "Sample photo · not The Angry Penne's dish" and credits the photographer. The Pexels License allows free commercial use without attribution, but stock food photos aren't the restaurant's dishes, so replace them with the restaurant's own photos before launch. The list and source links are in `samplePhotos` in `assets/js/data.js`.
  - Pasta: Penne Arrabbiata, Bucatini Carbonara
  - Pizza: Margherita, Pepperoni, Chicken Pesto Ranch, and the meat and veggie toppings
  - Appetizers: Rosemary Garlic Bread, Fusilli Mac n' Cheese
  - Lunch: Fettuccine Chicken Alfredo, Linguine Seafood Pesto, Chicken Parmesan, Chicken Caesar, Tuscan Shrimp
  - Beverages and Ask about (added 5 Dec 2026): Iced Tea, Soda, Beer, House white wines, Tiramisu, Signature hot sauce. The beer and soda photos show no brand labels, because the menu lists named brands. The hot sauce photo is a red chili sauce, not the house sauce.
  - **House red wines** uses `fb-wine-toast.jpg`, the restaurant's own photo of red wine at its tables. The post doesn't say which wine it is.
  - Closest available, not exact: the Chicken Parmesan photo is a plated chicken parmesan, but the menu lists a sandwich. The mac and cheese photo uses macaroni, not fusilli. The Chicken Pesto Ranch photo is a pesto-and-mozzarella pizza.
- `fb-dining-room.jpg` shows a staff member setting tables (face partly visible). Check that they're happy to appear.
- I didn't use the team photos from the page, because they show identifiable staff.
- **`entrance-stairs.jpg` is a guest upload on Google Maps**, kept because it's the only photo of the stairway entrance. Replace it with the restaurant's own photo or get permission.
- The earlier guest photos from Google Maps are no longer used.

## Sources

- Google Maps listing: https://www.google.com/maps/place/The+Angry+Penne/@15.2153331,145.719685,17z/data=!4m6!3m5!1s0x66d8b1884abfd2e1:0x28ce84a7e52ab78a!8m2!3d15.2153331!4d145.719685
- Facebook: https://www.facebook.com/chefnchan/ (photos: https://www.facebook.com/chefnchan/photos)
- Wanderlog: https://wanderlog.com/place/details/7647354/the-angry-penne
- Mindtrip: https://mindtrip.ai/restaurant/garapan-northern-mariana-islands/angry-penne/re-SoVUTXTr
- Tripadvisor (blocked automated reading; facts via search summaries): https://www.tripadvisor.com/Restaurant_Review-g609174-d25212862-Reviews-The_Angry_Penne-Garapan_Saipan_Northern_Mariana_Islands.html
- Yelp (blocked automated reading): https://www.yelp.com/biz/the-angry-penne-garapan
