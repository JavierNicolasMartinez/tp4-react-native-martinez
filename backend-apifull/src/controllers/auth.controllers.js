import { UserModel } from "../models/usuario.model.js";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "chubby_secret_key_2024";

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    SECRET_KEY,
    { expiresIn: "7d" }
  );
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({ where: { email, password } });

    if (!user) {
      return res.status(401).json({
        ok: false,
        message: "Email o contraseña incorrectos",
      });
    }

    res.status(200).json({
      ok: true,
      message: "Inicio de sesión exitoso",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user),
    });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await UserModel.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({
        ok: false,
        message: "El usuario ya existe",
      });
    }

    const user = await UserModel.create({ name, email, password });
    res.status(201).json({
      ok: true,
      message: "Usuario creado exitosamente",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user),
    });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};
