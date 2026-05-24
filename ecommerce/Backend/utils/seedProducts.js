const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Item = require("../models/Item");

dotenv.config();

const SAMPLE_PRODUCTS = [
  {
    name: "Midnight Silk Tie",
    category: "Ties",
    pricePerUnit: 28,
    stockQuantity: 40,
    description:
      "Classic navy silk tie with a subtle sheen — ideal for suits and formal events.",
    materialType: "Silk",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Burgundy Knit Tie",
    category: "Ties",
    pricePerUnit: 22,
    stockQuantity: 35,
    description:
      "Textured knit tie in deep burgundy — pairs with blazers and smart-casual looks.",
    materialType: "Wool blend",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Pinstripe Business Tie",
    category: "Ties",
    pricePerUnit: 26,
    stockQuantity: 30,
    description:
      "Slim pinstripe pattern for the office — structured shape holds a crisp knot.",
    materialType: "Polyester blend",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1586901533042-9a7e9604c6e0?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1586901533042-9a7e9604c6e0?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Cognac Leather Tote",
    category: "Bags",
    pricePerUnit: 95,
    stockQuantity: 18,
    description:
      "Structured leather tote with interior pockets — fits laptop, documents, and daily essentials.",
    materialType: "Leather",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Charcoal Crossbody Bag",
    category: "Bags",
    pricePerUnit: 68,
    stockQuantity: 25,
    description:
      "Compact crossbody with adjustable strap — hands-free for commutes and evenings out.",
    materialType: "Vegan leather",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Weekender Travel Bag",
    category: "Bags",
    pricePerUnit: 120,
    stockQuantity: 12,
    description:
      "Spacious weekender with reinforced handles — cabin-friendly size for short trips.",
    materialType: "Canvas & leather trim",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Forest Green Silk Tie",
    category: "Ties",
    pricePerUnit: 30,
    stockQuantity: 28,
    description:
      "Rich forest green silk with a refined matte finish — a statement piece for evening wear.",
    materialType: "Silk",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d256?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d256?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Champagne Satin Bow Tie",
    category: "Ties",
    pricePerUnit: 24,
    stockQuantity: 22,
    description:
      "Pre-tied satin bow tie in soft champagne — perfect for weddings and black-tie events.",
    materialType: "Satin",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1507679799987-c737795859a8?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507679799987-c737795859a8?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Slate Grey Wool Tie",
    category: "Ties",
    pricePerUnit: 27,
    stockQuantity: 32,
    description:
      "Medium-grey wool tie with a soft drape — versatile for business and smart casual.",
    materialType: "Wool",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Floral Pocket Square Set",
    category: "Ties",
    pricePerUnit: 18,
    stockQuantity: 45,
    description:
      "Cotton pocket square with muted floral print — adds colour without overpowering the suit.",
    materialType: "Cotton",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Oxford Blue Rep Stripe Tie",
    category: "Ties",
    pricePerUnit: 29,
    stockQuantity: 26,
    description:
      "Classic rep stripe in oxford blue and gold — a heritage look for the boardroom.",
    materialType: "Silk",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1625014618427-fbc0b655ec40?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1625014618427-fbc0b655ec40?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Black Leather Briefcase",
    category: "Bags",
    pricePerUnit: 145,
    stockQuantity: 10,
    description:
      "Slim leather briefcase with combination lock — professional carry for documents and laptop.",
    materialType: "Leather",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Tan Suede Messenger Bag",
    category: "Bags",
    pricePerUnit: 88,
    stockQuantity: 16,
    description:
      "Relaxed messenger in tan suede with brass hardware — ideal for creative workplaces.",
    materialType: "Suede",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1597633429214-040150c6d0c0?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1597633429214-040150c6d0c0?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Navy Nylon Backpack",
    category: "Bags",
    pricePerUnit: 72,
    stockQuantity: 30,
    description:
      "Lightweight navy backpack with padded laptop sleeve — commute-ready and weather-resistant.",
    materialType: "Nylon",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1622560480605-d2141e5fad77?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1622560480605-d2141e5fad77?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Olive Canvas Belt Bag",
    category: "Bags",
    pricePerUnit: 42,
    stockQuantity: 38,
    description:
      "Compact belt bag in olive canvas — hands-free essentials for travel and festivals.",
    materialType: "Canvas",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1547949003-979cc39be0c4?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1547949003-979cc39be0c4?w=600&auto=format&fit=crop",
    ],
  },
  {
    name: "Ivory Clutch Evening Bag",
    category: "Bags",
    pricePerUnit: 58,
    stockQuantity: 20,
    description:
      "Structured ivory clutch with gold clasp — refined companion for formal occasions.",
    materialType: "Faux leather",
    availability: true,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89fb4a0a24?w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89fb4a0a24?w=600&auto=format&fit=crop",
    ],
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    for (const product of SAMPLE_PRODUCTS) {
      await Item.findOneAndUpdate(
        { name: product.name },
        { ...product, supplier: "ThreadLine" },
        { upsert: true, new: true, runValidators: true }
      );
    }

    const count = await Item.countDocuments({
      category: { $in: ["Ties", "Bags"] },
    });

    console.log(`Seeded/updated ${SAMPLE_PRODUCTS.length} sample products (ties & bags).`);
    console.log(`Total Ties/Bags in catalog: ${count}`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();
