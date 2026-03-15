/**
 * ============================================================
 * UNIVERSAL CAFÉ / UNIVERSAL RESTAURANT — SITE CONFIG
 * ============================================================
 * OWNER: Replace ALL values marked [OWNER VERIFY] with real data.
 * This single file controls all external/configurable references.
 * ============================================================
 */

const SITE_CONFIG = {
  // ─── Business Identity ──────────────────────────────────────
  name:         "Universal Café & Restaurant",
  tagline:      "Where Every Flavour Tells a Story",
  address: {
    street:     "Jharoda Kalan",          // [OWNER VERIFY] exact street/plot number
    area:       "Jharoda Kalan",
    city:       "New Delhi",
    state:      "Delhi",
    pin:        "110072",                 // [OWNER VERIFY] exact PIN
    country:    "IN",
    lat:        28.6139,                  // [OWNER VERIFY] exact GPS latitude
    lng:        77.0090,                  // [OWNER VERIFY] exact GPS longitude
  },

  // ─── Contact ────────────────────────────────────────────────
  phone:        "+91-XXXXXXXXXX",         // [OWNER VERIFY] primary phone
  phone2:       "+91-XXXXXXXXXX",         // [OWNER VERIFY] alternate / WhatsApp
  whatsapp:     "91XXXXXXXXXX",           // [OWNER VERIFY] WhatsApp number (no + or spaces)
  email:        "info@universalcafe.in",  // [OWNER VERIFY]
  website:      "https://universalcafe.in", // [OWNER VERIFY]

  // ─── Social Media ───────────────────────────────────────────
  social: {
    facebook:   "https://facebook.com/universalcafedelhi",   // [OWNER VERIFY]
    instagram:  "https://instagram.com/universalcafedelhi",  // [OWNER VERIFY]
    twitter:    "https://twitter.com/universalcafedelhi",    // [OWNER VERIFY]
    zomato:     "https://zomato.com/delhi/universal-cafe",   // [OWNER VERIFY]
    swiggy:     "https://swiggy.com/restaurants/universal",  // [OWNER VERIFY]
  },

  // ─── Hours ──────────────────────────────────────────────────
  hours: {
    monday:    "10:00–21:00",
    tuesday:   "10:00–21:00",
    wednesday: "10:00–21:00",
    thursday:  "10:00–21:00",
    friday:    "10:00–21:00",
    saturday:  "10:00–21:00",
    sunday:    "10:00–21:00",  // [OWNER VERIFY] confirm Sunday hours
  },
  hoursDisplay: "10:00 AM – 9:00 PM, All Days",

  // ─── Pricing ────────────────────────────────────────────────
  avgCostForTwo: "₹450",   // verified from public listings
  priceRange:    "₹",

  // ─── Cuisine ────────────────────────────────────────────────
  cuisines: ["Chinese", "North Indian"],
  services: ["Dine-in", "Takeaway", "Home Delivery"],

  // ─── Analytics ──────────────────────────────────────────────
  ga4Id: "G-XXXXXXXXXX",  // [OWNER VERIFY] replace with real GA4 Measurement ID

  // ─── Maps ───────────────────────────────────────────────────
  // [OWNER VERIFY] replace src with your own Google Maps embed URL
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.0!2d77.009!3d28.614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMDAnMzIuNCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",

  // ─── Ordering ───────────────────────────────────────────────
  // WhatsApp message prefix for orders
  waOrderPrefix: "Hello! I'd like to place an order from Universal Café:\n\n",

  // ─── Meta / SEO ─────────────────────────────────────────────
  metaDescription: "Universal Café & Restaurant in Jharoda Kalan, Delhi — authentic Chinese & North Indian cuisine. Dine-in, Takeaway & Home Delivery. Open 10 AM–9 PM. Avg cost ₹450 for two.",
  keywords: "Universal Cafe Delhi, Universal Restaurant Jharoda Kalan, Chinese food Delhi, North Indian restaurant Delhi, restaurant near Jharoda Kalan",

  // ─── Open Graph / Social Preview ────────────────────────────
  ogImage: "assets/images/og-image.webp",  // [OWNER VERIFY] provide 1200×630px image
};

// Freeze so no accidental mutation
Object.freeze(SITE_CONFIG);
