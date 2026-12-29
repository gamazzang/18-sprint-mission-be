import express from "express";
import dotenv from "dotenv";
import connectDB from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

await connectDB();

app.listen(PORT, () => {
  console.log(`서버가 ${PORT}에 켜져있어요!💡`);
});
