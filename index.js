import express from "express";
import cors from "cors";
import moviesRoutes from "./routes/movies.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Movie API running" });
});

app.use("/movies", moviesRoutes);

const PORT = 3333;

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;