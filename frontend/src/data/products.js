export const products = [
  {
    id: 1,
    name: "D'Noré Nocté",
    fullName: "D'Noré Nocté Extrait de Parfum 100ml",
    subtitle: "For Women",
    category: "women",
    size: "100ml",
    type: "Extrait de Parfum",
    originalPrice: 1899,
    salePrice: 1499,
    image: "https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_01_06-AM-300x300.png",
    heroImage: "https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_00_31-AM.png",
    description: "A velvety nocturnal bloom — rich florals kissed by dark musk and warm amber. Nocté is the scent of confident femininity, designed to linger long after you've left the room.",
    notes: {
      top: ["Bergamot", "Black Pepper", "Pink Pepper"],
      heart: ["Rose Absolute", "Jasmine Sambac", "Iris"],
      base: ["Dark Musk", "Amber", "Sandalwood", "Patchouli"],
    },
    tags: ["Floral", "Oriental", "Sensual"],
    inStock: true,
    isNew: true,
    isBestseller: false,
  },
  {
    id: 2,
    name: "D'Noré Ember Veil",
    fullName: "D'Noré Ember Veil Unisex Extrait de Parfum 100ml",
    subtitle: "Unisex",
    category: "unisex",
    size: "100ml",
    type: "Extrait de Parfum",
    originalPrice: 1899,
    salePrice: 1499,
    image: "https://dnorebrands.com/wp-content/uploads/2026/05/COMING-SOON-2-300x300.png",
    heroImage: "https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_05_36-AM.png",
    description: "Warmth captured in a bottle. Ember Veil opens with smoky incense and dry woods before settling into a skin-close amber that feels like a second self.",
    notes: {
      top: ["Smoky Incense", "Cardamom", "Grapefruit"],
      heart: ["Cedarwood", "Vetiver", "Leather"],
      base: ["Amber Resin", "Benzoin", "Labdanum", "Vanilla"],
    },
    tags: ["Woody", "Smoky", "Warm"],
    inStock: true,
    isNew: false,
    isBestseller: true,
  },
  {
    id: 3,
    name: "D'Noré Oud Luxe",
    fullName: "D'Noré Oud Luxe Unisex Extrait de Parfum 100ml",
    subtitle: "Unisex",
    category: "unisex",
    size: "100ml",
    type: "Extrait de Parfum",
    originalPrice: 1899,
    salePrice: 1499,
    image: "https://dnorebrands.com/wp-content/uploads/2026/05/COMING-SOON-3-300x300.png",
    heroImage: "https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-10-2026-08_54_11-PM.png",
    description: "Bold, warm, and effortlessly refined. Oud Luxe is crafted to stand out — a majestic blend of agarwood and precious resins that commands presence and exudes timeless luxury.",
    notes: {
      top: ["Agarwood (Oud)", "Saffron", "Elemi"],
      heart: ["Rose Taif", "Frankincense", "Myrrh"],
      base: ["Sandalwood", "Amber", "Civet", "Musk"],
    },
    tags: ["Oud", "Oriental", "Luxury"],
    inStock: true,
    isNew: false,
    isBestseller: true,
  },
  {
    id: 4,
    name: "D'Noré Tempté",
    fullName: "D'Noré Tempté Extrait de Parfum 100ml",
    subtitle: "For Men",
    category: "men",
    size: "100ml",
    type: "Extrait de Parfum",
    originalPrice: 1899,
    salePrice: 1499,
    image: "https://dnorebrands.com/wp-content/uploads/2026/05/COMING-SOON-1-300x300.png",
    heroImage: "https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_05_36-AM.png",
    description: "The scent of a man who needs no introduction. Tempté opens with fresh citrus before revealing its true character — a deep, woody heart with an irresistible dry-down.",
    notes: {
      top: ["Calabrian Bergamot", "Sicilian Lemon", "Juniper"],
      heart: ["Cèdre Atlas", "Tobacco Leaf", "Geranium"],
      base: ["Dark Vetiver", "Oakmoss", "White Musk", "Ambergris"],
    },
    tags: ["Woody", "Fresh", "Masculine"],
    inStock: true,
    isNew: true,
    isBestseller: false,
  },
]

export const getProductsByCategory = (category) => {
  if (category === 'all') return products
  return products.filter(p => p.category === category)
}

export const getProductById = (id) => products.find(p => p.id === Number(id))

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
