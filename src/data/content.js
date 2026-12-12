/* ------------------------------------------------------------------
   ALL TEXT OF THE WEBSITE LIVES HERE.
   Source: Nature Delight company profile PDF (company-published info).

   To add an image later:
     1. put the file in  public/assets/products/   (e.g. milk.png)
     2. set that product's  image  to  "/assets/products/milk.png"
   When all images are added, set SHOW_IMAGE_HINTS to false.
------------------------------------------------------------------- */

export const SHOW_IMAGE_HINTS = true;

export const company = {
  name: "Nature Delight Dairy & Dairy Products Pvt. Ltd.",
  address: ["Gat No. 1189, A/P Kalas, Taluka Indapur,", "District Pune – 413105, Maharashtra, India"],
  phone: "+91 74474 05004",
  phoneLink: "tel:+917447405004",
  email: "customercare@naturedelightdairy.com",
  website: "https://naturedelightdairy.co.in/",
  websiteLabel: "naturedelightdairy.co.in",
};

/* Pinned "From farm to pack" story (Journey section) */
export const steps = [
  {
    name: "Milk procurement",
    big: "2.0M L",
    label: "milk-processing capacity per day",
    text: "Fresh milk is collected from the milk-producing belt around Indapur and brought into the processing system at Kalas.",
  },
  {
    name: "Quality testing",
    big: "FT-01",
    label: "Indifoss analyser + Anton Paar density meter",
    text: "Every lot is weighed and tested for quality and density before it is accepted into the plant.",
  },
  {
    name: "Chilling & storage",
    big: "< 5°C",
    label: "chilled, then held in milk silos",
    text: "Milk is chilled quickly and moved into silos so freshness is locked in before processing.",
  },
  {
    name: "Pasteurization",
    big: "80 ± 2°C",
    label: "pasteurization and cream separation",
    text: "Milk is pasteurized and the cream is separated, ready for milk, butter, ghee, powders and cultured products.",
  },
  {
    name: "Packing",
    big: "200 KL",
    label: "pouch-packing capacity per day",
    text: "Milk and dairy products are packed in consumer pouches, jars and bulk formats for every kind of buyer.",
  },
  {
    name: "Cold-chain delivery",
    big: "200,000 km",
    label: "company trucks, per day",
    text: "Insulated cold-chain transport carries fresh milk and dairy products across Maharashtra and beyond.",
  },
];

/* ------------------------------------------------------------------
   PRODUCT CATEGORIES (the pinned "Products" section).
   While the user is inside ONE category, scrolling moves through the
   products of that category. When the last product is reached, the
   next category starts.

   IMAGES: put each file in  public/assets/products/<category-id>/
   and set `image` to e.g. "/assets/products/market-milk/lite-milk.png"
   (until then a drawn placeholder pack is shown).
   `kind` = the placeholder drawing: bottle | sack | jar | pouch | tub
   `accent` = main colour of the category, `tint` = section background
------------------------------------------------------------------- */
const item = (name, note, packs, id, folder) => ({
  name,
  note,
  packs,
  image: null,
  imageHint: `/assets/products/${folder}/${id}.png`,
});

export const productCategories = [
  {
    id: "beverages",
    name: "Beverages",
    kind: "bottle",
    accent: "#e2557f",
    tint: "#fdeef3",
    items: [
      item("Badam Flavoured Milk", "Badam-flavoured milk in handy single-serve packs.", ["160 ml", "180 ml", "200 ml"], "badam", "beverages"),
      item("Butterscotch Flavoured Milk", "Butterscotch flavour from the flavoured-milk range.", ["Flavoured milk"], "butterscotch", "beverages"),
      item("Strawberry Flavoured Milk", "Strawberry flavour from the flavoured-milk range.", ["Flavoured milk"], "strawberry", "beverages"),
      item("Pista Flavoured Milk", "Pista flavour from the flavoured-milk range.", ["Flavoured milk"], "pista", "beverages"),
      item("Kesar Flavoured Milk", "Kesar flavour from the flavoured-milk range.", ["Flavoured milk"], "kesar", "beverages"),
      item("Chocolate Flavoured Milk", "Chocolate flavour from the flavoured-milk range.", ["Flavoured milk"], "chocolate", "beverages"),
    ],
  },
  {
    id: "condensed-dried",
    name: "Condensed & Dried Milk Products",
    short: "Condensed & Dried",
    kind: "sack",
    accent: "#d58a1f",
    tint: "#fff3de",
    items: [
      item("Condensed Milk", "Supplied in bulk, in tankers and barrels.", ["Bulk tankers", "Barrels"], "condensed-milk", "condensed-dried"),
      item("Skimmed Milk Powder", "Skimmed milk concentrated and spray-dried into powder.", ["25 kg bag"], "skimmed-milk-powder", "condensed-dried"),
      item("Whole Milk Powder", "Whole milk powder packed in 25 kg bags.", ["25 kg bag"], "whole-milk-powder", "condensed-dried"),
      item("Dairy Whitener", "Dairy whitener packed in 25 kg bags.", ["25 kg bag"], "dairy-whitener", "condensed-dried"),
    ],
  },
  {
    id: "fat-rich",
    name: "Fat Rich Dairy Products",
    short: "Fat Rich Dairy",
    kind: "jar",
    accent: "#d9a400",
    tint: "#fff8d6",
    items: [
      item("Butter", "Butter with 80–84% milk fat, stored cold at −18°C.", ["20 kg", "25 kg"], "butter", "fat-rich"),
      item("Ghee", "Clarified ghee in larger 5,000 ml and 15 kg packs.", ["5,000 ml", "15 kg"], "ghee", "fat-rich"),
      item("Ghee Jars", "Kitchen-size ghee jars for everyday cooking.", ["200 ml", "500 ml", "1,000 ml"], "ghee-jars", "fat-rich"),
      item("Butter Oil", "Butter oil supplied in large barrels.", ["200 kg barrel"], "butter-oil", "fat-rich"),
    ],
  },
  {
    id: "market-milk",
    name: "Market Milk",
    kind: "pouch",
    accent: "#1b8fd6",
    tint: "#eaf5fd",
    items: [
      item("Lite Milk", "Lite milk in pouch sizes from 200 ml up to 6 litres.", ["200 ml", "250 ml", "500 ml", "1 L", "6 L"], "lite-milk", "market-milk"),
      item("Double Toned Milk", "Double toned milk in pouch sizes from 200 ml up to 6 litres.", ["200 ml", "250 ml", "500 ml", "1 L", "6 L"], "double-toned-milk", "market-milk"),
      item("Toned Milk", "Toned milk in pouch sizes from 200 ml up to 6 litres.", ["200 ml", "250 ml", "500 ml", "1 L", "6 L"], "toned-milk", "market-milk"),
      item("Cow Milk", "Cow milk in pouch sizes from 200 ml up to 6 litres.", ["200 ml", "250 ml", "500 ml", "1 L", "6 L"], "cow-milk", "market-milk"),
      item("Power Milk", "Power milk in pouch sizes from 200 ml up to 6 litres.", ["200 ml", "250 ml", "500 ml", "1 L", "6 L"], "power-milk", "market-milk"),
      item("Full Cream Milk", "Full cream milk in pouch sizes from 200 ml up to 6 litres.", ["200 ml", "250 ml", "500 ml", "1 L", "6 L"], "full-cream-milk", "market-milk"),
    ],
  },
  {
    id: "fermented",
    name: "Fermented & Coagulated Milk Products",
    short: "Fermented & Coagulated",
    kind: "tub",
    accent: "#7b5cc4",
    tint: "#f0ebfa",
    items: [
      item("Dahi", "Set curd in retail packs, plus 5, 10 and 15 kg buckets.", ["200 g", "250 g", "500 g", "1 kg", "5 kg bucket", "10 kg bucket", "15 kg bucket"], "dahi", "fermented"),
      item("Butter Milk (Chach)", "Traditional buttermilk, cool and refreshing.", ["500 g"], "chach", "fermented"),
      item("Lassi", "Creamy lassi in Mango and Plain flavours.", ["Mango", "Plain", "200 g", "250 g"], "lassi", "fermented"),
      item("Paneer", "Paneer from 100 g retail packs up to 10 kg.", ["100 g", "200 g", "400 g", "1 kg", "5 kg", "10 kg"], "paneer", "fermented"),
      item("Shrikhand", "Classic shrikhand in two festive flavours.", ["Kesar Elaichi", "Badam Pista"], "shrikhand", "fermented"),
      item("Amrakhand", "Mango-flavoured shrikhand-style sweet.", ["Traditional sweet"], "amrakhand", "fermented"),
      item("Basundi", "Traditional sweetened, thickened milk dessert.", ["Traditional sweet"], "basundi", "fermented"),
      item("Doodh Peda", "Traditional milk-based sweet.", ["Traditional sweet"], "doodh-peda", "fermented"),
    ],
  },
];

/* Shown as a small line under the category list */
export const upcomingProducts = ["Ice cream", "UHT milk", "Cheese", "Frozen paneer"];

/* Scrolling strip under the About section */
export const marqueeWords = [
  "Milk", "Dahi", "Ghee", "Paneer", "Butter", "Lassi", "Chach",
  "Shrikhand", "Milk Powder", "Flavoured Milk", "Basundi", "Doodh Peda",
];

/* Counters in the Reach section */
export const stats = [
  { to: 2, decimals: 1, suffix: "M", label: "litres of milk processed per day (capacity)" },
  { to: 150, decimals: 0, suffix: "", label: "MT per day drying capacity" },
  { to: 100, decimals: 0, suffix: "", label: "MT per day butter production" },
  { to: 200000, decimals: 0, suffix: "", label: "km covered by company trucks per day" },
];

export const certifications = ["FSSAI", "FSSC 22000", "BIS", "HALAL", "AGMARK", "EIA"];

/* Navigation links (id = the section's id) */
export const navLinks = [
  { id: "about", label: "About" },
  { id: "journey", label: "Our process" },
  { id: "products", label: "Products" },
  { id: "reach", label: "Reach" },
];
