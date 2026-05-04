import React, { createContext, useReducer, useContext } from 'react';

// Estado inicial del contexto
const initialState = {
  movies: [], // Lista de películas
  categories: [], // Lista de categorías
  loading: false, // Estado de carga general
  error: null, // Manejo de errores
};

// Definimos el Reducer para manejar las acciones
const movieReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      // Establece el estado de carga
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      // Establece un error en caso de que falle alguna petición
      return { ...state, error: action.payload, loading: false };

    case 'SET_CATEGORIES':
      // Inicializa o actualiza la lista completa de categorías
      return { ...state, categories: action.payload, error: null };

    case 'ADD_CATEGORY':
      // Agrega una nueva categoría al estado actual
      return { ...state, categories: [...state.categories, action.payload] };

    case 'SET_MOVIES':
      // Inicializa o actualiza la lista completa de películas (para una categoría)
      return { ...state, movies: action.payload, error: null, loading: false };

    case 'ADD_MOVIE':
      // Acción para: Agregar elemento (Requisito TP3)
      return { ...state, movies: [...state.movies, action.payload] };

    case 'EDIT_MOVIE':
      // Acción para: Editar elemento (Requisito TP3)
      // Mapeamos las películas y actualizamos la que coincida con el ID
      return {
        ...state,
        movies: state.movies.map((movie) =>
          movie.id === action.payload.id ? action.payload : movie
        ),
      };

    case 'DELETE_MOVIE':
      // Acción para: Eliminar elemento (Requisito TP3)
      // Filtramos las películas, excluyendo la que se va a eliminar
      return {
        ...state,
        movies: state.movies.filter((movie) => movie.id !== action.payload),
      };

    default:
      return state;
  }
};

// Crear el contexto
const MovieContext = createContext();

// Proveedor del contexto que envuelve la aplicación
export const MovieProvider = ({ children }) => {
  // Inicializamos useReducer con nuestro movieReducer y el initialState
  const [state, dispatch] = useReducer(movieReducer, initialState);

  // Función para obtener categorías de la API
  const fetchCategories = async (token) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/categories`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.ok) {
        dispatch({ type: 'SET_CATEGORIES', payload: data.categories || [] });
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // Función para crear una nueva categoría
  const createCategory = async (name, token) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/categories`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ name, description: "Lista personalizada" }),
      });
      const data = await response.json();
      if (data.ok) {
        dispatch({ type: 'ADD_CATEGORY', payload: data.category });
        return data.category;
      }
    } catch (error) {
      console.error("Error creating category:", error);
    }
    return null;
  };

  // Función para obtener películas por categoría
  const fetchMoviesByCategory = async (categoryId, token) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/movies/${categoryId}`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (!response.ok) throw new Error("Error al obtener películas");
      const data = await response.json();
      dispatch({ type: 'SET_MOVIES', payload: data.movies || [] });
    } catch (error) {
      console.error("Error movies:", error);
      dispatch({ type: 'SET_ERROR', payload: "Ocurrió un error al cargar los títulos." });
    }
  };

  // Función para agregar una película a la lista
  const addMovie = async (movieData, token) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/movies`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(movieData),
      });
      const data = await response.json();
      if (data.ok) {
        dispatch({ type: 'ADD_MOVIE', payload: data.movie || movieData });
        return true;
      }
    } catch (error) {
      console.error("Error saving movie:", error);
    }
    return false;
  };

  // Función para editar el comentario de una película
  const editMovie = async (movieId, updatedData, token) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/movies/${movieId}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(updatedData),
      });
      const data = await response.json();
      if (data.ok) {
        // Actualiza el estado global de la película
        dispatch({ type: 'EDIT_MOVIE', payload: data.movie || { id: movieId, ...updatedData } });
        return true;
      }
    } catch (error) {
      console.error("Error updating movie:", error);
    }
    return false;
  };

  // Función para eliminar una película
  const deleteMovie = async (movieId, token) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/movies/${movieId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        dispatch({ type: 'DELETE_MOVIE', payload: movieId });
        return true;
      }
    } catch (error) {
      console.error("Error deleting movie:", error);
    }
    return false;
  };

  return (
    <MovieContext.Provider value={{
      state,
      dispatch,
      fetchCategories,
      createCategory,
      fetchMoviesByCategory,
      addMovie,
      editMovie,
      deleteMovie
    }}>
      {children}
    </MovieContext.Provider>
  );
};

// Hook personalizado para usar el contexto fácilmente en cualquier componente
export const useMovieContext = () => useContext(MovieContext);
