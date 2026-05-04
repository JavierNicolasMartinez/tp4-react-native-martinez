import { Router } from "express";
import {
  addMovieToCategory,
  getMoviesByCategory,
  deleteMovie,
} from "../controllers/pelicula.controllers.js";
import { validateToken } from "../middlewares/auth.middleware.js";

const router = Router();

// All movie operations require a valid user
router.use(validateToken);

router.post("/", addMovieToCategory);
router.get("/:categoryId", getMoviesByCategory);
router.delete("/:id", deleteMovie);

export default router;
