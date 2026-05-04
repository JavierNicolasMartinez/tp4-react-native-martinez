import { CategoriaModel } from "../models/categoria.model.js";

export const getAllCategories = async (req, res) => {
  try {
    const categories = await CategoriaModel.findAll({
      where: { usuario_id: req.user.id }
    });
    res.status(200).json({
      ok: true,
      categories,
    });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

export const getCategoryById = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await CategoriaModel.findByPk(id);
    if (!category) {
      return res.status(404).json({ ok: false, message: "Categoría no encontrada" });
    }
    res.status(200).json({ ok: true, category });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const category = await CategoriaModel.create({
      ...req.body,
      usuario_id: req.user.id
    });
    res.status(201).json({
      ok: true,
      message: "Categoría creada con éxito",
      category,
    });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const [updated] = await CategoriaModel.update(req.body, { 
      where: { id, usuario_id: req.user.id } 
    });
    if (updated === 0) {
      return res.status(404).json({ ok: false, message: "Categoría no encontrada o sin permisos" });
    }
    res.status(200).json({ ok: true, message: "Categoría actualizada con éxito" });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await CategoriaModel.destroy({ 
      where: { id, usuario_id: req.user.id } 
    });
    if (deleted === 0) {
      return res.status(404).json({ ok: false, message: "Categoría no encontrada o sin permisos" });
    }
    res.status(200).json({ ok: true, message: "Categoría eliminada con éxito" });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};
