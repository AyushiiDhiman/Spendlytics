import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB, { isDbReady } from "./config/db.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok", db: isDbReady() ? "connected" : "disconnected" }));

// Fail fast with a clear message instead of letting Mongoose buffer for 10s.
app.use("/api", (req, res, next) => {
  if (!isDbReady()) {
    return res.status(503).json({ message: "Database is not connected. Check MONGO_URI and Atlas status." });
  }
  next();
});

app.use("/api/expenses", expenseRoutes);
app.use("/api/ai", aiRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
