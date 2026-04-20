import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import moviesRoutes from "./routes/movies.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/movies", moviesRoutes);

// Root
app.get("/", (req, res) => {
  res.json({ message: "Movie API running" });
});

// Export for Vercel
export default app;

// Local run
if (process.env.NODE_ENV !== "production") {
  const PORT = 3333;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}