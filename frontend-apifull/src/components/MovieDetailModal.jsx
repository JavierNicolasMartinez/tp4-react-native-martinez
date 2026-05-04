import React from "react";
import { X, Star, Calendar } from "lucide-react";

const MovieDetailModal = ({ movie, isOpen, onClose }) => {
  if (!isOpen || !movie) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10">
      <div 
        className="absolute inset-0 bg-[#0a0a0c]/95 backdrop-blur-2xl animate-in fade-in duration-500" 
        onClick={onClose} 
      />
      
      <div className="relative w-full max-w-4xl bg-surface border-2 border-white/5 rounded-[3rem] overflow-hidden shadow-[0_0_120px_rgba(0,0,0,0.9)] animate-in zoom-in duration-500 flex flex-col md:flex-row h-full max-h-[80vh]">
        {/* Close Button Mobile */}
        <button 
          onClick={onClose}
          className="md:hidden absolute top-6 right-6 z-50 p-4 bg-white/10 backdrop-blur-md rounded-2xl text-white"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Poster Side */}
        <div className="w-full md:w-[45%] h-64 md:h-auto relative overflow-hidden group">
          <img 
            src={movie.image_url || movie.image || "https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?auto=format&fit=crop&q=80&w=800"}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#111114] via-transparent to-transparent opacity-60" />
        </div>

        {/* Info Side */}
        <div className="flex-1 p-8 md:p-14 flex flex-col justify-center relative overflow-y-auto custom-scrollbar">
           {/* Close Button Desktop */}
           <button 
              onClick={onClose}
              className="hidden md:flex absolute top-10 right-10 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all group"
            >
              <X className="w-6 h-6 text-white/20 group-hover:text-white transition-colors" />
            </button>

            <div className="space-y-10">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="px-4 py-1.5 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg border border-primary/20">
                    {movie.genre || "Cine / Drama"}
                  </span>
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-yellow-500/10 text-yellow-500 text-[10px] font-black uppercase tracking-[0.2em] rounded-lg border border-yellow-500/20">
                    <Star className="w-3.5 h-3.5 fill-yellow-500" />
                    {movie.stars || "8.5"} / 10
                  </div>
                </div>
                
                <h2 className="text-4xl md:text-6xl font-black font-['Outfit'] italic tracking-tighter text-white uppercase leading-tight">
                  {movie.title}
                </h2>

                <div className="flex items-center gap-3 text-white/40">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="text-sm font-bold uppercase tracking-widest">{movie.year || "2024"}</span>
                </div>
              </div>

              <div className="space-y-5">
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 font-['Outfit']">Sinopsis</h3>
                <p className="text-lg text-white/60 leading-relaxed font-light">
                  {movie.description || "Experimental narrative focusing on visual storytelling and atmosphere. A journey through the unexpected realms of modern cinema."}
                </p>
              </div>

              {movie.comment && (
                <div className="space-y-4 pt-6 border-t border-white/5">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary/50 font-['Outfit']">Mi Comentario</h3>
                  <div className="p-6 bg-primary/5 border border-primary/10 rounded-3xl">
                    <p className="text-white/60 italic font-light leading-relaxed">
                      "{movie.comment}"
                    </p>
                  </div>
                </div>
              )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailModal;
