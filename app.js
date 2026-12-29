import express from "express";
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json("Hello");
});

app.listen(PORT, () => {
  console.log(`서버가 ${PORT}에 켜져있어요!💡`);
});
