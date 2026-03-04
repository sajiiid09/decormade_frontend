export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5005/api"

export type CatalogProduct = {
  id: string
  title: string
  retailPrice: number
  images: string[]
  category: string
  description: string
}

const DUMMY_CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "demo-001",
    title: "Solstice Ceramic Vase",
    retailPrice: 89,
    images: ["https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1200&q=80"],
    category: "vases",
    description: "Hand-finished ceramic vase with a matte sand texture and sculptural silhouette.",
  },
  {
    id: "demo-002",
    title: "Aurelia Wall Mirror",
    retailPrice: 149,
    images: ["https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80"],
    category: "mirrors",
    description: "Rounded brass-tone mirror designed to brighten and visually expand smaller rooms.",
  },
  {
    id: "demo-003",
    title: "Terra Indoor Planter",
    retailPrice: 64,
    images: ["https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80"],
    category: "pots",
    description: "Minimal stoneware planter with drainage tray for modern indoor greenery.",
  },
  {
    id: "demo-004",
    title: "Noir Soy Candle Set",
    retailPrice: 39,
    images: ["https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80"],
    category: "candles",
    description: "Set of two hand-poured soy candles with cedar, fig, and amber notes.",
  },
  {
    id: "demo-005",
    title: "Harvest Serving Bowl",
    retailPrice: 72,
    images: ["https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=1200&q=80"],
    category: "bowls",
    description: "Wide ceramic serving bowl glazed in an organic cream finish for daily hosting.",
  },
  {
    id: "demo-006",
    title: "Lumen Table Lamp",
    retailPrice: 129,
    images: ["https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?auto=format&fit=crop&w=1200&q=80"],
    category: "lamps",
    description: "Soft ambient table lamp featuring a linen shade and brushed bronze stem.",
  },
  {
    id: "demo-007",
    title: "Contour Framed Artwork",
    retailPrice: 119,
    images: ["https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80"],
    category: "art",
    description: "Abstract neutral-toned art print in a slim oak frame for modern interiors.",
  },
  {
    id: "demo-008",
    title: "Moss Linen Pillow",
    retailPrice: 46,
    images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80"],
    category: "pillows",
    description: "Washed linen throw pillow with down-alternative insert and hidden zipper.",
  },
  {
    id: "demo-009",
    title: "Arc Floating Shelf",
    retailPrice: 98,
    images: ["https://images.unsplash.com/photo-1616594039964-3f90df4ee6ff?auto=format&fit=crop&w=1200&q=80"],
    category: "shelves",
    description: "Curved-edge floating shelf in walnut veneer for books, ceramics, and decor.",
  },
  {
    id: "demo-010",
    title: "Riverstone Accent Vase",
    retailPrice: 94,
    images: ["https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?auto=format&fit=crop&w=1200&q=80"],
    category: "vases",
    description: "Textured statement vase inspired by natural river-worn stone shapes.",
  },
]

export const apiUrl = (path: string) =>
  `${API_URL}${path.startsWith("/") ? path : `/${path}`}`

export async function fetchCatalogProducts() {
  try {
    const response = await fetch(apiUrl("/catalog"))
    if (!response.ok) {
      throw new Error("Failed to fetch products")
    }
    const data = await response.json()
    return data.data // Following sendSuccess structure { success: true, data: [...] }
  } catch {
    return DUMMY_CATALOG_PRODUCTS
  }
}

export async function fetchCatalogProduct(id: string) {
  try {
    const response = await fetch(apiUrl(`/catalog/${id}`))
    if (!response.ok) {
      throw new Error("Failed to fetch product")
    }
    const data = await response.json()
    return data.data
  } catch {
    const fallbackProduct = DUMMY_CATALOG_PRODUCTS.find((product) => product.id === id)
    if (fallbackProduct) {
      return fallbackProduct
    }
    throw new Error("Failed to fetch product")
  }
}
