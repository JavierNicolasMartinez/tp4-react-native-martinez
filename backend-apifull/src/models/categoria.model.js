import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { UserModel } from "./usuario.model.js";

export const CategoriaModel = sequelize.define(
  "categoria",
  {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    timestamps: false,
    createdAt: false,
    updatedAt: false,
  },
);

// Relationship: User has many Categories
UserModel.hasMany(CategoriaModel, {
  foreignKey: "usuario_id",
  as: "categorias",
  onDelete: "CASCADE",
});

CategoriaModel.belongsTo(UserModel, {
  foreignKey: "usuario_id",
  as: "usuario",
});
