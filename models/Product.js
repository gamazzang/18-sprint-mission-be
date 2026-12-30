import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "상품명을 입력해주세요."],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "상품 설명을 입력해주세요."],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "가격을 입력해주세요."],
      min: [0, "가격은 0원 이상이어야 해요."],
    },
    tags: [String],
  },
  { timestamps: true, toJSON: { virtuals: true } },
);

const Product = mongoose.model("Product", productSchema);
export default Product;
