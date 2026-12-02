import { Router } from "express";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { q = "", category = "", sort = "newest", page = "1", limit = "12" } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (q.trim()) filter.$text = { $search: q.trim() };
    const sorts = { newest: { createdAt: -1 }, priceLow: { price: 1 }, priceHigh: { price: -1 }, rating: { rating: -1 } };
    const p = Math.max(1, Number(page) || 1);
    const l = Math.min(40, Math.max(1, Number(limit) || 12));
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sorts[sort] || sorts.newest).skip((p - 1) * l).limit(l),
      Product.countDocuments(filter)
    ]);
    res.json({ products, pagination: { total, page: p, pages: Math.ceil(total / l) } });
  } catch { res.status(500).json({ message: "Could not load products." }); }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json({ product });
  } catch { res.status(400).json({ message: "Invalid product ID." }); }
});

router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, description, price, category, image, stock, brand } = req.body;
    if (!name || !description || !category || !Number.isFinite(Number(price)) || Number(price) < 0)
      return res.status(400).json({ message: "Valid name, description, category and price are required." });
    const product = await Product.create({ name, description, price: Number(price), category, image, stock: Number(stock) || 0, brand });
    res.status(201).json({ product });
  } catch { res.status(500).json({ message: "Could not create product." }); }
});

export default router;
