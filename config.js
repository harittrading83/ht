/* =====================================================================
   HARIT TRADING — WEBSITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the website.
   Change any text between quotes "like this". Keep commas and brackets.

   TO ADD A PRODUCT: copy one product block { ... }, paste it at the end
   of the "products" list, put a comma between blocks, and change the details.
   TO ADD A CATEGORY: add a line to "categories". Categories with no
   products are hidden automatically.
   TO ADD A PHOTO: put the image in the "images" folder and set
   image: "images/your-photo.jpg". Leave image: "" to show a drawn icon.
   ===================================================================== */

window.SITE = {

  /* ---------- Company details ---------- */
  company: {
    name: "HARIT TRADING",
    tagline: "General Suppliers | Construction Materials | Office & Industrial Supplies",
    phone: "8178160980",            // shown on site; +91 added for calls/WhatsApp
    countryCode: "91",
    whatsapp: "8178160980",         // leave "" to hide WhatsApp buttons
    email: "harittrading@outlook.com",
    gst: "07BWFPS3988D1Z3",
    address: "Delhi, India",        // update with your full address
    hours: "Mon – Sat, 9:30 AM – 7:00 PM",
    logo: "images/logo.png"         // your logo file; "" shows the plain "H" badge instead
  },

  /* ---------- Top banner (hero) ---------- */
  hero: {
    title: "Safety gear and site supplies for India's construction companies",
    text: "Welding, electrical, cut-resistant, PVC and general-purpose hand gloves — supplied in bulk with certificates and GST invoices.",
    points: ["Bulk & project orders", "Certificates on request", "GST invoicing"]
  },

  /* ---------- About section ---------- */
  about: {
    title: "About us",
    text: "Harit Trading is a general supplier serving construction companies, contractors and industrial sites. We supply personal protective equipment, construction materials and office & industrial consumables, with a focus on dependable quality, correct documentation and on-time delivery to site.",
    reasons: [
      { title: "Certified products", text: "EN388, CE and electrical-class gloves supplied with test certificates where required." },
      { title: "Project-ready supply", text: "Bulk quantities for site teams — welders, grinders, electricians, helpers and supervisors." },
      { title: "Clean paperwork", text: "GST-registered supplier with proper invoices for your procurement and audit records." }
    ]
  },

  /* ---------- Categories (order here = order of filter buttons) ----------
     color = colour of the drawn product icon when no photo is given */
  categories: [
    { id: "welding",      name: "Welding & Heat",        color: "#b5652b" },
    { id: "leather",      name: "Leather Work Gloves",   color: "#c99a5b" },
    { id: "pvc",          name: "PVC / Chemical",        color: "#d9481f" },
    { id: "electrical",   name: "Electrical Safety",     color: "#e8b400" },
    { id: "cut",          name: "Cut Protection",        color: "#6f8a96" },
    { id: "vibration",    name: "Anti-vibration",        color: "#3b3f45" },
    { id: "general",      name: "General Purpose",       color: "#e9e4d8" },
    { id: "construction", name: "Construction Materials", color: "#8a8f96" },
    { id: "office",       name: "Office & Industrial Supplies", color: "#4f6d8f" }
  ],

  /* ---------- Products ----------
     Fields:
       name        – product name (required)
       category    – one of the category ids above (required)
       size        – e.g. '14"'
       material    – e.g. "Top grain leather"
       description – one or two lines
       features    – list of short points
       certs       – list of certifications, e.g. ["EN388", "CE"]
       note        – small highlighted note (optional)
       image       – "images/file.jpg" or "" for icon
       featured    – true to show a "Popular" tag
  ------------------------------------------------------------------ */
  products: [
    {
      name: "14\" Leather Welding Gloves — Heavy Duty",
      category: "welding",
      size: "14\"",
      material: "Leather",
      description: "Heavy-duty leather hand gloves for welders, with Kevlar stitching for heat and wear resistance.",
      features: ["Heavy duty Kevlar stitching", "14\" length for forearm cover", "For arc welding & gas cutting"],
      certs: ["EN388"],
      note: "Certificate supplied with order",
      image: "images/products/harit-welding.jpg",
      featured: true
    },
    {
      name: "TIG Welding Gloves (Argon) — Penguin GZA-002-G-U",
      category: "welding",
      size: "",
      material: "Top grain leather",
      description: "Soft top grain leather TIG / argon welding gloves for fine finger control. Make: Penguin Gloves, model GZA-002-G-U.",
      features: ["Top grain leather", "Kevlar stitching", "15° temperature rating", "Make: Penguin Gloves"],
      certs: ["CE"],
      note: "Supplied with Test Certificate (TC)",
      image: "",
      featured: false
    },
    {
      name: "14\" Leather Gloves for Grinders / Helpers",
      category: "leather",
      size: "14\"",
      material: "Leather",
      description: "Durable 14\" leather gloves for grinding, material handling and helper work on site.",
      features: ["14\" length", "Abrasion resistant leather", "For grinders & helpers"],
      certs: [],
      note: "",
      image: "images/products/harit-grinder.jpg",
      featured: false
    },
    {
      name: "Gloves, Double Dipped, PVC — 14\"",
      category: "pvc",
      size: "14\"",
      material: "PVC, double dipped",
      description: "Double-dipped PVC gloves for wet work, concrete, chemicals and oils.",
      features: ["Double dipped PVC coating", "14\" gauntlet length", "Liquid & chemical splash protection"],
      certs: [],
      note: "",
      image: "images/products/harit-pvc-red.jpg",
      featured: false
    },
    {
      name: "Hand Gloves — PVC Double Dipped 14\"",
      category: "pvc",
      size: "14\"",
      material: "PVC, double dipped",
      description: "14\" PVC double-dipped hand gloves for curing, shuttering oil, cement slurry and general wet work.",
      features: ["Double dipped PVC", "14\" length", "Good grip when wet"],
      certs: [],
      note: "",
      image: "images/products/harit-pvc-orange.jpg",
      featured: false
    },
    {
      name: "Electrical Resistance Hand Gloves — Class 3, 14\"",
      category: "electrical",
      size: "14\"",
      material: "Insulating rubber",
      description: "Class 3 electrical insulating hand gloves for electricians and live-line work.",
      features: ["Electrical resistance Class 3", "14\" length", "For electrical maintenance teams"],
      certs: ["Class 3"],
      note: "",
      image: "images/products/harit-electrical.jpg",
      featured: true
    },
    {
      name: "Cut Resistant Hand Gloves — 10\"",
      category: "cut",
      size: "10\"",
      material: "Cut-resistant knit",
      description: "10\" cut-resistant gloves for handling sheet metal, glass, rebar and sharp edges.",
      features: ["Cut resistant", "10\" length", "Good dexterity"],
      certs: [],
      note: "",
      image: "images/products/harit-cut.jpg",
      featured: false
    },
    {
      name: "Anti-vibration Gloves",
      category: "vibration",
      size: "",
      material: "",
      description: "Anti-vibration gloves for operators of breakers, drills, compactors and grinders.",
      features: ["Reduces hand-arm vibration", "For power tool operators"],
      certs: [],
      note: "",
      image: "images/products/harit-antivibration.jpg",
      featured: false
    },
    {
      name: "Cotton Hand Gloves 10\" — Staff & Supervisors",
      category: "general",
      size: "10\"",
      material: "Cotton",
      description: "Comfortable 10\" cotton gloves for staff, supervisors, stores and light handling.",
      features: ["Breathable cotton", "10\" length", "For light-duty work"],
      certs: [],
      note: "",
      image: "images/products/harit-cotton.jpg",
      featured: false
    }
  ],

  /* ---------- Footer ---------- */
  footer: "Prices and stock on request. Product images are representative."
};
