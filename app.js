import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
import Product from "./models/Product.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

await connectDB();

/* 상세 조회 */
app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const filtered = await Product.findById(id);
    if (!filtered) {
      res.status(404).json({ message: "해당 항목을 찾을 수 없어요." });
      return;
    }
    res.json(filtered);
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400).json({ message: "올바르지 않은 형식이에요." });
      return;
    }
    res.status(500).json({ message: "서버 오류가 발생했어요." });
  }
});

/* 조회 */
app.get("/products", async (req, res) => {
  try {
    /* 상품 목록 페이지네이션 */
    const page = +req.query.page || 1;
    const pageSize = +req.query.pageSize || 10;
    /* 상품 목록 검색 */
    const keyword = req.query.keyword || "";
    const filter = keyword
      ? {
          $or: [
            { name: { $regex: keyword, $options: "i" } },
            { description: { $regex: keyword, $options: "i" } },
          ],
        }
      : {};
    const products = await Product.find(filter)
      .sort({ createdAt: -1 }) /* 최신순 정렬 */
      .skip((page - 1) * pageSize)
      .limit(pageSize);
    const totalCount = await Product.countDocuments(filter);
    res.json({ list: products, totalCount });
  } catch (error) {
    res.status(500).json({ message: "서버 오류가 발생했어요." });
  }
});

/* 추가 */
app.post("/products", async (req, res) => {
  try {
    const { name, description, price, tags } = req.body;
    const createproduct = await Product.create({
      name,
      description,
      price,
      tags,
    });
    res.status(201).json(createproduct);
  } catch (error) {
    if (error.name === "ValidationError") {
      res.status(400).json({ message: "필수값을 입력하세요." });
      return;
    }
    res.status(500).json({ message: "서버 오류가 발생했어요." });
  }
});

/* 수정 */
app.patch("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      res.status(404).json({ message: "해당 항목을 찾을 수 없어요." });
      return;
    }
    res.json(updated);
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400).json({ message: "올바르지 않은 형식이에요." });
      return;
    }
    if (error.name === "ValidationError") {
      res.status(400).json({ message: "필수값을 입력하세요." });
      return;
    }
    res.status(500).json({ message: "서버 오류가 발생했어요." });
  }
});

/* 삭제 */
app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: "해당 항목을 찾을 수 없어요." });
      return;
    }
    res.status(200).json({ message: "삭제를 완료했어요." });
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400).json({ message: "올바르지 않은 상품 ID예요." });
      return;
    }
    res.status(500).json({ message: "서버 오류가 발생했어요." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`서버가 ${PORT}에 켜져있어요!💡`);
});
