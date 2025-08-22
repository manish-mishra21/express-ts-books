import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config";
import bookRoutes from "./routes/book.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.get("/", (_req, res) => res.send("Express + TypeScript Books API"));
app.use("/books", bookRoutes);

connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});
