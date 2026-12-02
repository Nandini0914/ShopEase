import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, index: true },
  brand: { type: String, default: "" },
  image: { type: String, default: "" },
  stock: { type: Number, default: 0, min: 0 },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

productSchema.index({ name: "text", description: "text", brand: "text" });
export default mongoose.model("Product", productSchema);
