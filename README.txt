HARIT TRADING — WEBSITE
=======================

Files
  index.html   The website layout. You do not need to edit this.
  config.js    ALL your content: company details, categories, products.
  images/      Put product photos and your logo here.

How to update
  1. Open config.js in any text editor (Notepad, VS Code, TextEdit).
  2. Change the text inside the quotes. Keep the commas and brackets.
  3. Save. Refresh the page in your browser to see the change.

Add a product
  Copy one product block, from {  to  }, paste it after the last product,
  make sure there is a comma between the blocks, and edit it.
  Example:
    {
      name: "Safety Helmet — ISI Marked",
      category: "construction",
      size: "",
      material: "HDPE",
      description: "Ratchet-type safety helmet for site workers.",
      features: ["ISI marked", "Adjustable ratchet"],
      certs: ["IS 2925"],
      note: "",
      image: "images/helmet.jpg",
      featured: false
    }

Add a photo
  Copy the photo into the images folder (e.g. images/tig-gloves.jpg) and set
  image: "images/tig-gloves.jpg". Square or 4:3 photos look best.
  Leave image: "" to show the drawn glove icon in the category colour.

Add a category
  Add a line in "categories", e.g.
    { id: "helmets", name: "Safety Helmets", color: "#f5b700" },
  then use category: "helmets" on products. Empty categories stay hidden.

Going live
  Upload the whole folder to any static host: Netlify Drop (drag and drop),
  GitHub Pages, Cloudflare Pages, or your domain's cPanel "public_html".
  It also works by double-clicking index.html on your computer.
