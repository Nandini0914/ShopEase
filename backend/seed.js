import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";
dotenv.config();

const products = [
  { name: "Studio Wireless Headphones", description: "Immersive sound, soft ear cushions and all-day battery life.", price: 3499, category: "Electronics", brand: "SoundCore", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900", stock: 24, rating: 4.8, featured: true },
  { name: "Everyday Minimal Sneakers", description: "Clean everyday sneakers with a comfortable cushioned sole.", price: 2299, category: "Fashion", brand: "Northline", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900", stock: 18, rating: 4.6 },
  { name: "Modern Desk Lamp", description: "A warm adjustable lamp for focused work and relaxed evenings.", price: 1599, category: "Home", brand: "Luma", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900", stock: 31, rating: 4.7 },
  { name: "Classic Analog Watch", description: "A timeless minimalist watch with a stainless steel finish.", price: 4199, category: "Accessories", brand: "Aster", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900", stock: 12, rating: 4.5 },
  { name: "Compact Travel Backpack", description: "A lightweight everyday backpack with practical compartments.", price: 1899, category: "Fashion", brand: "Roam", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900", stock: 20, rating: 4.4 },
  { name: "Portable Bluetooth Speaker", description: "Room-filling portable audio in a compact water-resistant design.", price: 2799, category: "Electronics", brand: "SoundCore", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900", stock: 16, rating: 4.7 },
  { name: "Ceramic Coffee Set", description: "A simple ceramic cup set for slow mornings and coffee breaks.", price: 999, category: "Home", brand: "Clay & Co", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900", stock: 40, rating: 4.3 },
  { name: "Everyday Sunglasses", description: "Lightweight frames with a versatile modern silhouette.", price: 1299, category: "Accessories", brand: "Aster", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900", stock: 28, rating: 4.5 }
];

try {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Demo products inserted.");
  process.exit(0);
} catch (error) {
  console.error(error);
  process.exit(1);
}
