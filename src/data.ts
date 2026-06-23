import { MenuItem, Review, GalleryItem } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "kulhad_chai",
    title: "Kulhad Chai",
    subtitle: "The Heritage Clay Blend",
    description: "Our signature cardamom and organic ginger infusement, simmered slowly and poured into rustic, hand-thrown clay kulhads. The contact with baking-hot clay imparts a earthy fragrance of Punjab's soil.",
    category: "chai",
    image: "/src/assets/images/kulhad_chai_1782205349116.jpg",
    durationString: "Simmered 45 Mins • 110 Calories",
    tags: ["Earthy", "Signature", "Ginger-Infused"]
  },
  {
    id: "signature_coffee",
    title: "Artisanal Coffee",
    subtitle: "Dark Velvet Craft",
    description: "Crafted with medium-roasted Arabica beans sourced directly from Chikmagalur. Expressed through brass filters or steam espresso, giving a dense, velvet foam layered with fine dark chocolate and hazelnut undertones.",
    category: "coffee",
    image: "/src/assets/images/luxury_coffee_1782205406989.jpg",
    durationString: "Double Shot Espresso • 180 Calories",
    tags: ["Chikmagalur Arabica", "Brass-Filtered", "Craft Cream"]
  },
  {
    id: "fusion_burger",
    title: "Tikka Fusion Burger",
    subtitle: "The King Punjabi Burger",
    description: "A colossal, juicy paneer-tikka or slow-cooked roasted spice patty, layered with smoked mint sauce, caramelized onions, and home-churned white butter on a wood-fired sourdough bun.",
    category: "burgers",
    image: "/src/assets/images/gourmet_burger_1782205385085.jpg",
    durationString: "Flame-Grilled • 420 Calories",
    tags: ["Paneer Tikka", "Fired Sourdough", "Mint Chutney"]
  },
  {
    id: "punjabi_specials",
    title: "Amritsari Kulcha Platter",
    subtitle: "Taste of the Soil",
    description: "Crispy, multi-layered flatbread stuffed with roasted potatoes, hand-crushed coriander seeds, and pomegranate powder. Served with tangy wood-fired chickpea gray and fresh white butter.",
    category: "specials",
    // Premium CDN fallback that matches warm espresso tones
    image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&q=80&w=1200",
    durationString: "Clay-Oven Baked • 320 Calories",
    tags: ["Tandoori", "Clay Oven", "Makhan Butter"]
  },
  {
    id: "signature_shakes",
    title: "Thandi Kesar Shakes",
    subtitle: "Rich Cream Indulgence",
    description: "Double-boiled thick buffalo milk blended with hand-plucked Kashmiri saffron strands, green cardamom, almond-pistachio slivers, and served in a chilled stone jar.",
    category: "shakes",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=1200",
    durationString: "Stone Chilled • 290 Calories",
    tags: ["Kashmiri Saffron", "Stone Jar", "Pistachio Crust"]
  },
  {
    id: "mocktails",
    title: "Bathinda Sunrise Mocktail",
    subtitle: "Midnight Sparklers",
    description: "A sparkling, moody botanical fusion of local pomegranate reduction, freshly squeezed sweet lime, a hint of black salt, and cold-pressed mint leaves topped with crushed spring ice.",
    category: "mocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=1200",
    durationString: "Cocktail Muddled • 120 Calories",
    tags: ["Muddled Mint", "Pomegranate Redux", "Black Salt Fizz"]
  },
  {
    id: "snacks",
    title: "Ajwain Paneer Pakora",
    subtitle: "Crisp Whispers of Bathinda",
    description: "Thick, pillowy squares of organic cottage cheese marinated in yellow chili paste and carom seeds, coated in coarse chickpea batter and air-fried to a gold crisp. Served with home-ground plum dip.",
    category: "snacks",
    image: "https://images.unsplash.com/photo-1599307767316-7265ca598a3c?auto=format&fit=crop&q=80&w=1200",
    durationString: "Crisp Fried • 150 Calories",
    tags: ["Cottage Cheese", "Plum Dip", "Ajwain Crisp"]
  }
];

export const REVIEWS: Review[] = [
  {
    id: "review_1",
    rating: 5,
    text: "Very good place to visit and service is very good amazing food.",
    author: "Gurbaksh Singh",
    role: "Local Connoisseur",
    date: "June 2026"
  },
  {
    id: "review_2",
    rating: 5,
    text: "Very good food and what a great hospitality.",
    author: "Ramanpreet Kaur",
    role: "Culinary Reviewer",
    date: "May 2026"
  },
  {
    id: "review_3",
    rating: 5,
    text: "The food is awesome and service is also good.",
    author: "Amit Bathinda",
    role: "Frequent Resident",
    date: "April 2026"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "gallery_1",
    image: "/src/assets/images/cafe_storefront_1782206924346.jpg",
    title: "Our Grand Bathinda Storefront",
    category: "Storefront"
  },
  {
    id: "gallery_2",
    image: "/src/assets/images/kulhad_chai_1782205349116.jpg",
    title: "Hands Sculpting Warm Clay Chai",
    category: "Heritage"
  },
  {
    id: "gallery_3",
    image: "/src/assets/images/cafe_friends_1782205369285.jpg",
    title: "Laughter Enveloped in Golden Steam",
    category: "Friends"
  },
  {
    id: "gallery_4",
    image: "/src/assets/images/gourmet_burger_1782205385085.jpg",
    title: "Sourdough Crusted Tikka Fusion Burger",
    category: "Gastronomy"
  },
  {
    id: "gallery_5",
    image: "/src/assets/images/luxury_coffee_1782205406989.jpg",
    title: "The Chikmagalur Craft Roast",
    category: "Coffee-Brew"
  },
  {
    id: "gallery_6",
    image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=1200",
    title: "Cozy Corners of Majhe Aalea",
    category: "Warmth"
  }
];
