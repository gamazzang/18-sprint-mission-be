import mongoose from "mongoose";

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB 연결 완료💫");
  } catch (error) {
    console.error("MongoDB 연결 실패💥");
    process.exit(1);
  }
}

export default connectDB;
