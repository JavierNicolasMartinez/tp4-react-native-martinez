import { Op } from "sequelize";
import { UserModel } from "../models/usuario.model.js";
import { CategoriaModel } from "../models/categoria.model.js";

export const getAllUsers = async (_req, res) => {
  try {
    const users = await UserModel.findAll();
    if (!users) {
      return res.status(404).json({ message: "No se encontraron usuarios" });
    }
    res.status(200).json({
      ok: true,
      message: "Usuarios obtenidos correctamente",
      users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserModel.findByPk(id);

    if (!user) {
      return res.status(404).json({
        ok: false,
        message: "Usuario no encontrado",
      });
    }
    res.status(200).json({
      ok: true,
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, message: error.message });
  }
};

// export const createUser = async (req, res) => {
//   try {
//     const user = await UserModel.create(req.body);
//     res.json(user);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

export const updateUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const [updated] = await UserModel.update(
      { name, email, password },
      { where: { id: req.params.id } },
    );
    if (updated === 0) {
      return res.status(404).json({ ok: false, message: "User no existe" });
    }
    res
      .status(204)
      .json({ ok: true, message: "Se actualizo un usuario con éxito" });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserModel.findByPk(id);
    if (!user) {
      return res.status(404).json({
        ok: false,
        message: "Usuario no encontrado",
      });
    } else {
      await UserModel.destroy({
        where: { id: id },
      });
      res.status(200).json({
        ok: true,
        message: "Usuario eliminado correctamente",
      });
    }
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};
