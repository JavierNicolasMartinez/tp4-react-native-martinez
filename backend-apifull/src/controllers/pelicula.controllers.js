import { PeliculaModel } from "../models/pelicula.model.js";

export const addMovieToCategory = async (req, res) => {
  const { title, description, year, image_url, genre, stars, id, categoria_id, comment } = req.body;
  try {
    const movie = await PeliculaModel.create({
      title,
      description,
      year,
      image_url,
      genre,
      stars,
      movie_api_id: id,
      categoria_id,
      comment,
    });
    res.status(201).json({
      ok: true,
      message: "Película agregada con éxito a la categoría",
      movie,
    });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

export const getMoviesByCategory = async (req, res) => {
  const { categoryId } = req.params;
  try {
    const movies = await PeliculaModel.findAll({
      where: { categoria_id: categoryId },
    });
    res.status(200).json({
      ok: true,
      movies,
    });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

export const deleteMovie = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await PeliculaModel.destroy({ where: { id } });
    if (deleted === 0) {
      return res.status(404).json({ ok: false, message: "Película no encontrada" });
    }
    res.status(200).json({ ok: true, message: "Película eliminada con éxito" });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};
