import jwt from "jsonwebtoken";

export const validateToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(403).json({
      ok: false,
      message: "No se proporcionó un token de seguridad",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "chubby_secret_key_2024");
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      message: "Token no válido o expirado",
    });
  }
};
