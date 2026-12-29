import "dotenv/config";
import mongoose from "mongoose";
import Product from "./models/Product.js";

const data = Array.from({ length: 20 }, (_, i) => ({
  name: `테스트 상품 ${i + 1}`,
  description: `테스트 상품 ${i + 1} 설명이에요`,
  price: (i + 1) * 1000,
  tags: ["테스트"],
}));

await mongoose.connect(process.env.MONGODB_URI);
await Product.insertMany(data);
console.log("시드 완료! 🌱");
await mongoose.disconnect();
