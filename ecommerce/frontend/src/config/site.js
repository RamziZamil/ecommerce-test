/** Site-wide brand and catalog structure (ties & bags) */
export const SITE = {
  name: "ThreadLine",
  nameAccent: "Line",
  namePrimary: "Thread",
  tagline: "Premium Ties & Bags",
  description:
    "Curated silk ties, knit ties, leather bags, and everyday carry — crafted for work, events, and travel.",
  url: "https://threadline.com",
  currency: "JOD",
  email: "hello@threadline.com",
  phone: "+962 7 9123 4567",
  address: "Amman, Jordan",
};

/** Classic vintage theme (matches index.css @theme) */
export const THEME = {
  brand: "#4a3728",
  accent: "#b8956a",
  cream: "#f7f3eb",
  ink: "#2a2420",
};

export const PRODUCT_CATEGORIES = [
  {
    slug: "Ties",
    label: "Ties",
    number: "01",
    accent: "primary",
    icon: "tie",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900&auto=format&fit=crop",
    description:
      "Silk, knit, and classic neckties in timeless patterns. From boardroom staples to statement pieces for special occasions.",
    cta: "Shop Ties",
  },
  {
    slug: "Bags",
    label: "Bags",
    number: "02",
    accent: "burgundy",
    icon: "bag",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&auto=format&fit=crop",
    description:
      "Leather totes, crossbody bags, briefcases, and weekenders — designed to carry your essentials in style.",
    cta: "Shop Bags",
  },
];

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/products" },
  { label: "Collections", to: "/collections" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_SHOP_LINKS = [
  { name: "All Products", to: "/products" },
  { name: "Ties", to: "/products?category=Ties" },
  { name: "Bags", to: "/products?category=Bags" },
  { name: "New Arrivals", to: "/products" },
  { name: "Collections", to: "/collections" },
];

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920&auto=format&fit=crop&q=80";

export const WHY_CHOOSE = [
  {
    title: "Premium Materials",
    description:
      "Silk, fine wool, and full-grain leather selected for look, feel, and longevity.",
  },
  {
    title: "Thoughtful Design",
    description:
      "Classic proportions and modern details that pair with suits, casual wear, and travel.",
  },
  {
    title: "Curated Selection",
    description:
      "Every tie and bag is chosen to mix and match — build a wardrobe, not a warehouse.",
  },
  {
    title: "Fair Pricing",
    description:
      "Luxury presentation without luxury markups — quality you can wear every day.",
  },
];

export const SEO_BY_ROUTE = {
  "/": {
    title: `${SITE.name} — ${SITE.tagline} | Online Boutique`,
    description: SITE.description,
    keywords:
      "ties, silk ties, neckties, leather bags, handbags, totes, mens accessories, womens bags, ThreadLine, Jordan",
  },
  "/products": {
    title: `Shop Ties & Bags | ${SITE.name}`,
    description:
      "Browse our full catalog of ties and bags. Filter by category, price, and style.",
    keywords: "shop ties, buy bags online, leather bags, silk ties, ThreadLine shop",
  },
  "/collections": {
    title: `Collections | ${SITE.name}`,
    description:
      "Explore our tie and bag collections — office essentials, weekend carry, and gift-ready sets.",
    keywords: "tie collection, bag collection, fashion accessories, ThreadLine",
  },
  "/contact": {
    title: `Contact ${SITE.name} | Customer Support`,
    description: `Questions about sizing, orders, or wholesale? Contact the ${SITE.name} team.`,
    keywords: `contact ${SITE.name}, customer support, ties bags store`,
  },
  "/privacy-policy": {
    title: `Privacy Policy | ${SITE.name}`,
    description: `How ${SITE.name} collects and protects your personal information.`,
    keywords: "privacy policy, data protection",
  },
  "/terms-and-conditions": {
    title: `Terms & Conditions | ${SITE.name}`,
    description: `Terms for shopping at ${SITE.name}.`,
    keywords: "terms and conditions",
  },
};
