import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { startDB } from "./src/config/db.js";

// Routes
import authRoutes from "./src/routes/auth.routes.js";
import userRoutes from "./src/routes/user.routes.js";
import categoriaRoutes from "./src/routes/categoria.routes.js";
import movieRoutes from "./src/routes/pelicula.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Base routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoriaRoutes);
app.use("/api/movies", movieRoutes);


app.listen(PORT, async () => {
  await startDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});

