import React, { useState, useEffect } from "react";
import { X, Plus, Check, Loader2, BookmarkPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useMovieContext } from "../context/MovieContext"; // Importamos el contexto global

const SaveToCategoryModal = ({ movie, isOpen, onClose }) => {
  const { user, token } = useAuth();
  
  // Extraemos estado y funciones del contexto global
  const { state, fetchCategories, createCategory, addMovie } = useMovieContext();
  const { categories, loading: ctxLoading } = state;

  const [selectedCategory, setSelectedCategory] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);
  const [success, setSuccess] = useState(false);

  // Efecto para cargar categorías al abrir el modal si el usuario está autenticado
  useEffect(() => {
    if (isOpen && user) {
      fetchCategories(token);
    }
  }, [isOpen, user]);

  // Seleccionar la primera categoría por defecto cuando cargan
  useEffect(() => {
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories]);

  // Maneja la creación de una nueva categoría
  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) return;
    setLoading(true);
    const newCat = await createCategory(newCategoryName, token);
    if (newCat) {
      setSelectedCategory(newCat.id);
      setNewCategoryName("");
      setShowNewCategoryInput(false);
    }
    setLoading(false);
  };

  // Maneja el guardado de una película en una categoría (Acción: Agregar elemento)
  const handleSave = async () => {
    if (!selectedCategory) return;
    setLoading(true);
    try {
      const movieData = {
        title: movie.title,
        description: movie.description || movie.overview,
        year: movie.year || (movie.release_date ? new Date(movie.release_date).getFullYear() : 2024),
        image_url: movie.image_url || movie.image || (movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : ""),
        genre: movie.genre || (movie.genres ? movie.genres[0]?.name : "Cine"),
        stars: movie.stars || movie.vote_average || 0,
        id: movie.id, // Referencia si se necesita
        categoria_id: selectedCategory,
        comment: comment,
      };

      const isSuccess = await addMovie(movieData, token);

      if (isSuccess) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
          setSuccess(false);
          setComment("");
        }, 1500);
      }
    } catch (error) {
      console.error("Error saving movie:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-12">
      <div className="absolute inset-0 bg-[#0a0a0c]/90 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-surface border-2 border-white/5 rounded-[4rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] animate-in zoom-in duration-500">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all"
        >
          <X className="w-6 h-6 text-white/40" />
        </button>

        <div className="p-12 sm:p-16 space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-black font-['Outfit'] uppercase tracking-tighter italic">
              Guardar en <span className="text-primary">Mi Lista</span>
            </h2>
            <p className="text-white/20 text-lg">Selecciona una categoría y añade tu reseña personal.</p>
          </div>

          <div className="space-y-8">
            {/* Category Selection */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] font-['Outfit'] ml-2">Seleccionar Lista</label>
              
              {categories.length === 0 && ctxLoading ? (
                <div className="flex items-center gap-4 p-6 bg-white/5 rounded-3xl animate-pulse">
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                  <span className="text-white/20 uppercase font-black text-xs tracking-widest">Cargando listas...</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-6 rounded-3xl border-2 transition-all flex items-center justify-between group ${
                        selectedCategory === cat.id
                          ? "bg-primary/20 border-primary text-white"
                          : "bg-white/5 border-transparent text-white/40 hover:bg-white/10"
                      }`}
                    >
                      <span className="font-bold font-['Outfit'] uppercase italic">{cat.name || cat.nombre}</span>
                      {selectedCategory === cat.id && <Check className="w-5 h-5 text-primary" />}
                    </button>
                  ))}
                  
                  {!showNewCategoryInput ? (
                    <button
                      onClick={() => setShowNewCategoryInput(true)}
                      className="p-6 rounded-3xl border-2 border-dashed border-white/10 text-white/20 hover:text-primary hover:border-primary/50 transition-all flex items-center justify-center gap-3"
                    >
                      <Plus className="w-5 h-5" />
                      <span className="font-bold uppercase text-[10px] tracking-widest">Nueva Lista</span>
                    </button>
                  ) : (
                    <div className="col-span-full flex gap-3 animate-in slide-in-from-top-4">
                      <input
                        type="text"
                        placeholder="Nombre de la lista..."
                        className="glass-input flex-1 py-5 px-8 text-sm"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        autoFocus
                      />
                      <button
                        onClick={handleCreateCategory}
                        disabled={loading || !newCategoryName.trim()}
                        className="p-5 bg-primary text-white rounded-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                      >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
                      </button>
                      <button
                        onClick={() => setShowNewCategoryInput(false)}
                        className="p-5 bg-white/5 text-white/40 rounded-2xl hover:bg-white/10 transition-all"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Comment Section */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] font-['Outfit'] ml-2">Tu Reseña (Opcional)</label>
              <textarea
                placeholder="¿Qué te pareció la película?..."
                className="glass-input w-full min-h-[150px] p-8 text-lg resize-none"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleSave}
            disabled={loading || !selectedCategory || success}
            className={`w-full group relative overflow-hidden rounded-[2.5rem] py-8 transition-all duration-500 ${
              success ? "bg-green-500" : "bg-white hover:bg-primary"
            }`}
          >
            <div className="relative flex items-center justify-center gap-4 text-black group-hover:text-white transition-colors duration-500">
              {success ? (
                <>
                  <Check className="w-6 h-6 text-white" />
                  <span className="text-xl font-black uppercase text-white tracking-[0.2em] font-['Outfit'] italic">¡GUARDADO!</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className={`w-6 h-6 ${loading ? "animate-bounce" : ""}`} />
                  <span className="text-xl font-black uppercase tracking-[0.2em] font-['Outfit'] italic">
                    {loading ? "GUARDANDO..." : "GUARDAR TÍTULO"}
                  </span>
                </>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaveToCategoryModal;
