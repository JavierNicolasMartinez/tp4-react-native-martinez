import React, { useState, useEffect, useCallback, useMemo } from "react";
import { FolderPlus, Trash2, ChevronRight, List, MessageSquarePlus, Star, Loader2, X, Info, Edit3 } from "lucide-react";
import MovieDetailModal from "../components/MovieDetailModal";
import { useAuth } from "../context/AuthContext";
import { useMovieContext } from "../context/MovieContext"; // Importamos el contexto global
import { useNavigate } from "react-router-dom";

const MyList = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  
  // Extraemos estado y funciones del contexto global
  const { state, fetchCategories, createCategory, fetchMoviesByCategory, deleteMovie, editMovie } = useMovieContext();
  const { categories, movies, loading, error } = state;

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showNewCatModal, setShowNewCatModal] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [movieForDetail, setMovieForDetail] = useState(null);

  // Efecto para cargar categorías al iniciar si el usuario está autenticado
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchCategories(token);
  }, [user]);

  // Seleccionar la primera categoría por defecto cuando cargan
  useEffect(() => {
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories]);

  // Efecto para cargar películas cuando cambia la categoría seleccionada
  useEffect(() => {
    if (selectedCategory) {
      fetchMoviesByCategory(selectedCategory, token);
    }
  }, [selectedCategory]);

  // Maneja la creación de una nueva categoría
  const handleCreateCategory = useCallback(async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setActionLoading(true);
    const newCat = await createCategory(newCatName, token);
    if (newCat) {
      setSelectedCategory(newCat.id);
      setShowNewCatModal(false);
      setNewCatName("");
    }
    setActionLoading(false);
  }, [newCatName, createCategory, token]);

  // Maneja la edición de un comentario de una película
  const handleEditMovie = useCallback(async (movie) => {
    const newComment = window.prompt("Edita tu comentario para esta película:", movie.comment);
    // Si el usuario no cancela y el comentario es diferente
    if (newComment !== null && newComment !== movie.comment) {
      const updatedMovie = { ...movie, comment: newComment };
      await editMovie(movie.id, updatedMovie, token);
    }
  }, [editMovie, token]);

  // Maneja la eliminación de una película
  const handleDeleteMovie = useCallback(async (movieId) => {
    if (!window.confirm("¿Estás seguro de eliminar esta película de tu lista?")) return;
    await deleteMovie(movieId, token);
  }, [deleteMovie, token]);

  const handleOpenDetail = useCallback((movie) => {
    setMovieForDetail(movie);
    setIsDetailOpen(true);
  }, []);

  // Memorizar la lista de categorías para evitar re-renders en la barra lateral al interactuar con otras partes de la UI
  const renderedCategories = useMemo(() => {
    return categories.map((cat) => (
      <button
        key={cat.id}
        onClick={() => setSelectedCategory(cat.id)}
        className={`w-full flex items-center justify-between p-7 rounded-[2rem] transition-all border ${
          selectedCategory === cat.id
            ? "bg-primary/10 border-primary text-white shadow-xl shadow-primary/5"
            : "bg-surface/50 border-white/5 text-white/40 hover:bg-surface hover:text-white"
        }`}
      >
        <div className="flex items-center gap-5">
           <List className={`w-5 h-5 ${selectedCategory === cat.id ? "text-primary" : "text-white/20"}`} />
           <span className="text-xl font-bold font-['Outfit'] uppercase tracking-tight italic">
             {cat.name || cat.nombre}
           </span>
        </div>
        <ChevronRight className={`w-5 h-5 opacity-20 ${selectedCategory === cat.id ? "rotate-90 opacity-100 text-primary" : ""}`} />
      </button>
    ));
  }, [categories, selectedCategory]);

  // Memorizar la lista de películas con cálculos costosos de UI en un map
  const renderedMovies = useMemo(() => {
    return movies.map((movie) => (
      <div key={movie.id} className="bg-surface/50 p-8 rounded-[3rem] border border-white/5 hover:border-primary/20 transition-all flex flex-col gap-6 group">
         <div className="flex gap-6">
            <img 
              src={movie.image_url} 
              alt={movie.title} 
              className="w-32 h-48 object-cover rounded-2xl shadow-2xl bg-white/5" 
            />
            <div className="flex-1 space-y-4">
               <div className="space-y-1">
                  <h3 className="text-2xl font-black font-['Outfit'] tracking-tight group-hover:text-primary transition-colors text-white italic truncate max-w-[200px]">
                    {movie.title}
                  </h3>
                  <div className="flex items-center gap-2">
                     <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                     <span className="text-xs font-black text-white/60 uppercase">{movie.stars || "S/N"}</span>
                     <span className="text-white/10 mx-2">|</span>
                     <span className="text-xs font-bold text-white/20 uppercase tracking-widest">{movie.year}</span>
                  </div>
               </div>
               <div className="p-4 bg-[#0a0a0c] rounded-2xl border border-white/5 space-y-2">
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/20">Mi Comentario</span>
                  <p className="text-sm text-white/40 italic leading-relaxed line-clamp-3">
                     {movie.comment || "Aún no has añadido una reseña para esta película..."}
                  </p>
               </div>
            </div>
         </div>
         <div className="flex items-center gap-4 pt-4 border-t border-white/5">
            <button 
             onClick={() => handleOpenDetail(movie)}
             className="flex-1 bg-white/5 hover:bg-primary/20 hover:text-primary p-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 group/btn text-white/40"
            >
               <Info className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
               Ver Detalles
            </button>
            {/* Botón para editar el comentario de la película (Acción: Editar elemento) */}
            <button 
             onClick={() => handleEditMovie(movie)}
             className="p-4 bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white rounded-xl transition-all"
             title="Editar reseña"
            >
               <Edit3 className="w-4 h-4" />
            </button>
            <button 
             onClick={() => handleDeleteMovie(movie.id)}
             className="p-4 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all"
            >
               <Trash2 className="w-4 h-4" />
            </button>
         </div>
      </div>
    ));
  }, [movies, handleOpenDetail, handleEditMovie, handleDeleteMovie]);

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 space-y-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
        <div className="space-y-4">
           <h1 className="text-6xl font-black font-['Outfit'] tracking-tighter uppercase italic">
             Mis <span className="text-primary">Listas</span>
           </h1>
           <p className="text-white/30 text-2xl font-light">Gestiona tus películas favoritas y añade tus propias reseñas.</p>
        </div>
        <button 
          onClick={() => setShowNewCatModal(true)}
          className="flex items-center gap-3 px-10 py-5 bg-primary rounded-3xl font-black uppercase tracking-widest text-sm shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:scale-105 transition-all text-white"
        >
          <FolderPlus className="w-5 h-5" />
          Nueva Categoría
        </button>
      </div>

      <div className="grid lg:grid-cols-[350px_1fr] gap-20">
        {/* Categorías Sidebar */}
        <aside className="space-y-8">
           <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 px-4 font-['Outfit']">Directorios de Cine</h3>
           <div className="space-y-4">
             {renderedCategories}
           </div>
        </aside>

        {/* Listado de Películas con Comentarios */}
        <main className="space-y-12">
           {error && (
             <div className="p-8 bg-red-500/5 border border-red-500/20 rounded-[2.5rem] flex items-center gap-6 animate-in slide-in-from-top-4 duration-500">
                <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center">
                   <FolderPlus className="w-6 h-6 text-red-500 rotate-45" />
                </div>
                <div className="flex-1 space-y-1">
                   <p className="text-red-500 font-bold uppercase tracking-widest text-[10px]">Error de Conexión</p>
                   <p className="text-white/60 text-lg">{error}</p>
                </div>
             </div>
           )}

           {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10 opacity-30">
               {[1,2,3,4].map(i => <div key={i} className="h-64 bg-surface rounded-[2.5rem] animate-pulse" />)}
             </div>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               {renderedMovies}
               {movies.length === 0 && (
                 <div className="col-span-full py-40 text-center space-y-6 bg-surface/20 rounded-[3rem] border border-dashed border-white/5">
                   <List className="w-20 h-20 text-white/10 mx-auto" />
                   <div className="space-y-2">
                      <p className="text-white/60 font-black text-2xl uppercase tracking-tighter italic">Lista Vacía</p>
                      <p className="text-white/20 text-lg font-light">Esta categoría aún no tiene títulos guardados.</p>
                   </div>
                 </div>
               )}
             </div>
           )}
        </main>
      </div>

      {/* New Category Modal */}
      {showNewCatModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-[#0a0a0c]/90 backdrop-blur-xl" onClick={() => setShowNewCatModal(false)} />
          <div className="relative w-full max-w-md bg-surface border-2 border-white/5 rounded-[3rem] p-10 space-y-8 animate-in zoom-in duration-300 shadow-2xl">
            <div className="space-y-2">
              <h2 className="text-3xl font-black font-['Outfit'] uppercase italic text-white">Nueva <span className="text-primary">Categoría</span></h2>
              <p className="text-white/20 text-sm">Crea un directorio para tus películas.</p>
            </div>
            <form onSubmit={handleCreateCategory} className="space-y-6">
              <input
                type="text"
                placeholder="Nombre de la lista..."
                className="glass-input w-full py-5 px-8 text-lg"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                autoFocus
                required
              />
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowNewCatModal(false)}
                  className="flex-1 py-5 bg-white/5 text-white/40 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all font-['Outfit']"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={actionLoading || !newCatName.trim()}
                  className="flex-[2] py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 disabled:opacity-50 font-['Outfit']"
                >
                  {actionLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : "Crear Directorio"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      <MovieDetailModal
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setMovieForDetail(null);
        }}
        movie={movieForDetail}
      />
    </div>
  );
};

export default MyList;

