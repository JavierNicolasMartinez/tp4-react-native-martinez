import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { CategoriaModel } from "./categoria.model.js";

export const PeliculaModel = sequelize.define(
  "pelicula",
  {
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    image_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    genre: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    stars: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    movie_api_id: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: false,
  }
);

// Relation 1:M (Category -> Pelicula)
CategoriaModel.hasMany(PeliculaModel, {
  foreignKey: "categoria_id",
  as: "peliculas",
  onDelete: "CASCADE",
});

PeliculaModel.belongsTo(CategoriaModel, {
  foreignKey: "categoria_id",
  as: "categoria",
});
