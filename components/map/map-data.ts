export type Category =
  | 'Grocery'
  | 'Dairy'
  | 'Pharmacy'
  | 'Bakery'
  | 'Hardware'
  | 'Electronics'
  | 'Fruits & Vegetables'
  | 'Restaurants'

export const categoryColors: Record<Category, string> = {
  Grocery: 'var(--chart-1)',
  Dairy: 'var(--chart-3)',
  Pharmacy: 'oklch(0.6 0.2 25)',
  Bakery: 'var(--chart-4)',
  Hardware: 'oklch(0.5 0.05 250)',
  Electronics: 'oklch(0.55 0.13 200)',
  'Fruits & Vegetables': 'var(--chart-1)',
  Restaurants: 'var(--chart-2)',
}

export type Vendor = {
  id: number
  name: string
  category: Category
  x: number
  y: number
  distance: string
  eta: string
  rating: number
  orders: number
}

// customer location (center-ish), coords on a 100x70 viewBox grid
export const customer = { x: 50, y: 36 }

export const vendors: Vendor[] = [
  { id: 1, name: 'Sharma Kirana Store', category: 'Grocery', x: 22, y: 14, distance: '0.4 km', eta: '9 min', rating: 4.8, orders: 142 },
  { id: 2, name: 'Daily Fresh Dairy', category: 'Dairy', x: 38, y: 10, distance: '0.6 km', eta: '11 min', rating: 4.7, orders: 98 },
  { id: 3, name: 'GreenLeaf Pharmacy', category: 'Pharmacy', x: 70, y: 12, distance: '0.8 km', eta: '14 min', rating: 4.9, orders: 76 },
  { id: 4, name: 'Anand Bakery', category: 'Bakery', x: 84, y: 22, distance: '1.1 km', eta: '16 min', rating: 4.9, orders: 130 },
  { id: 5, name: 'Verma Hardware', category: 'Hardware', x: 14, y: 34, distance: '0.5 km', eta: '10 min', rating: 4.5, orders: 41 },
  { id: 6, name: 'Spark Electronics', category: 'Electronics', x: 86, y: 44, distance: '1.3 km', eta: '18 min', rating: 4.6, orders: 53 },
  { id: 7, name: 'Mandi Fresh Veggies', category: 'Fruits & Vegetables', x: 30, y: 52, distance: '0.7 km', eta: '12 min', rating: 4.8, orders: 167 },
  { id: 8, name: 'Spice Route Kitchen', category: 'Restaurants', x: 62, y: 58, distance: '0.9 km', eta: '15 min', rating: 4.7, orders: 210 },
  { id: 9, name: 'Gupta General Store', category: 'Grocery', x: 48, y: 18, distance: '0.3 km', eta: '7 min', rating: 4.6, orders: 88 },
  { id: 10, name: 'MilkMan Co-op', category: 'Dairy', x: 64, y: 28, distance: '0.6 km', eta: '11 min', rating: 4.5, orders: 64 },
  { id: 11, name: 'CityCare Pharmacy', category: 'Pharmacy', x: 18, y: 54, distance: '0.8 km', eta: '13 min', rating: 4.8, orders: 72 },
  { id: 12, name: 'Sweet Crumbs', category: 'Bakery', x: 42, y: 62, distance: '1.0 km', eta: '16 min', rating: 4.7, orders: 95 },
  { id: 13, name: 'BuildIt Hardware', category: 'Hardware', x: 76, y: 64, distance: '1.4 km', eta: '19 min', rating: 4.4, orders: 33 },
  { id: 14, name: 'Volt Gadgets', category: 'Electronics', x: 8, y: 20, distance: '0.7 km', eta: '12 min', rating: 4.5, orders: 47 },
  { id: 15, name: 'Farm Basket', category: 'Fruits & Vegetables', x: 56, y: 46, distance: '0.4 km', eta: '8 min', rating: 4.9, orders: 188 },
  { id: 16, name: 'Tandoori Junction', category: 'Restaurants', x: 28, y: 30, distance: '0.5 km', eta: '10 min', rating: 4.8, orders: 240 },
  { id: 17, name: 'Apna Bazaar', category: 'Grocery', x: 90, y: 34, distance: '1.2 km', eta: '17 min', rating: 4.6, orders: 110 },
  { id: 18, name: 'Orchard Fruits', category: 'Fruits & Vegetables', x: 72, y: 50, distance: '1.0 km', eta: '15 min', rating: 4.7, orders: 121 },
]
