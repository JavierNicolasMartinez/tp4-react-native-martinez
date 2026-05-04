import React, { memo } from "react";
import { Star, BookmarkPlus, Info, MessageSquareText } from "lucide-react";

const MovieCard = memo(({ movie, onSave, onReview }) => {
  return (
    <div className="group relative bg-[#111114] rounded-[2rem] aspect-[2/3] overflow-hidden border border-white/5 transition-all duration-300 hover:border-primary/50 cursor-pointer">
      {/* Poster Image */}
      <img
        src={movie.image_url || movie.image || "https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?auto=format&fit=crop&q=80&w=500"}
        alt={movie.title}
        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
        loading="lazy"
      />

      {/* Basic Info (Visible) */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-[#0a0a0c]/80 backdrop-blur-md p-5 rounded-2xl border border-white/10 group-hover:bg-[#0a0a0c] transition-colors">
          <h3 className="text-lg font-bold font-['Outfit'] line-clamp-1 mb-1">{movie.title}</h3>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-[10px] text-yellow-500 font-black">
              <Star className="w-3 h-3 fill-yellow-500" />
              {movie.stars || "0.0"}
            </div>
            <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{movie.year || "2024"}</span>
          </div>
        </div>
      </div>

      {/* Desktop Hover Actions */}
      <div className="absolute inset-x-6 top-6 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-[-10px] group-hover:translate-y-0">
        <button 
          onClick={(e) => { e.stopPropagation(); onReview(movie); }}
          className="bg-primary px-3 py-1.5 rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
        >
           <MessageSquareText className="w-3.5 h-3.5 text-white" />
           <span className="text-[10px] font-black uppercase tracking-widest text-white">Review</span>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onSave(movie); }}
          className="p-3 bg-white text-black hover:bg-primary hover:text-white rounded-xl transition-all shadow-xl"
        >
          <BookmarkPlus className="w-4 h-4" />
        </button>
      </div>

      {/* Badge Genre */}
      <div className="absolute bottom-32 left-8 bg-[#0a0a0c]/60 backdrop-blur-md px-3 py-1 rounded-lg text-[9px] font-bold text-white/50 uppercase tracking-widest">
         {movie.genre || "Cine"}
      </div>
    </div>
  );
});

export default MovieCard;
