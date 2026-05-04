import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { Search, Film, Loader2, Sparkles, RefreshCw, Layers } from "lucide-react";
import MovieCard from "../components/MovieCard";
import SaveToCategoryModal from "../components/SaveToCategoryModal";
import MovieDetailModal from "../components/MovieDetailModal";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredMovies, setFilteredMovies] = useState([]);
  
  // Modal State
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [movieForDetail, setMovieForDetail] = useState(null);

  // Pagination & Infinite Scroll
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isInfiniteLoading, setIsInfiniteLoading] = useState(false);
  const sentinelRef = useRef(null);

  // Aggressive Search State
  const [isSearchingDeeper, setIsSearchingDeeper] = useState(false);
  const [searchProgress, setSearchProgress] = useState(0);
  const searchLimit = 10; // Max pages to scan (approx. 2500 movies)
  const abortControllerRef = useRef(null);

  const mapShowToMovie = (show) => ({
    id: `tv_${show.id}`,
    title: show.name,
    image_url: show.image?.original || show.image?.medium || "https://images.unsplash.com/photo-1485856407642-7f9ba0268b51?q=80&w=800",
    description: show.summary ? show.summary.replace(/<[^>]*>?/gm, '') : "Sin descripción disponible.",
    stars: show.rating?.average?.toString() || "N/A",
    year: show.premiered ? show.premiered.split('-')[0] : "2024",
    genre: show.genres?.[0] || "Cine",
  });

  const handleSaveClick = useCallback((movie) => {
    if (!user) {
      navigate("/login");
      return;
    }
    setSelectedMovie(movie);
    setIsModalOpen(true);
  }, [user, navigate]);

  const handleReviewClick = useCallback((movie) => {
    setMovieForDetail(movie);
    setIsDetailOpen(true);
  }, []);

  const fetchMovies = useCallback(async (isFirstLoad = true) => {
    if (isFirstLoad) setLoading(true);
    else setIsInfiniteLoading(true);

    // Reset aggressive search if starting a new search
    setIsSearchingDeeper(false);
    setSearchProgress(0);

    try {
      if (searchTerm) {
        // Initial Search via TVMaze Search API
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${searchTerm}`);
        const data = await response.json();
        const mappedResults = data.map(item => mapShowToMovie(item.show));
        
        if (mappedResults.length > 0) {
          setMovies(mappedResults);
          setFilteredMovies(mappedResults);
          setHasMore(false);
        } else {
          // Trigger Aggressive Search if 0 results
          handleDeepSearch(searchTerm);
        }
      } else {
        // Discovery logic...
        const response = await fetch(`https://api.tvmaze.com/shows?page=${page}`);
        const data = await response.json();
        
        if (data.length === 0) {
          setHasMore(false);
        } else {
          const mappedResults = data.map(mapShowToMovie);
          
          if (isFirstLoad) {
            try {
              const devResponse = await fetch("https://devsapihub.com/api-movies/limit/20");
              const devData = await devResponse.json();
              const mixed = [...(Array.isArray(devData) ? devData : []), ...mappedResults];
              setMovies(mixed);
              setFilteredMovies(mixed);
            } catch (e) {
              setMovies(mappedResults);
              setFilteredMovies(mappedResults);
            }
          } else {
            setMovies(prev => [...prev, ...mappedResults]);
            setFilteredMovies(prev => [...prev, ...mappedResults]);
          }
        }
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
      setIsInfiniteLoading(false);
    }
  }, [page, searchTerm]);

  const handleDeepSearch = async (term) => {
    setIsSearchingDeeper(true);
    let foundResults = [];
    
    // Safety: use a loop to scan pages
    for (let p = 0; p < searchLimit; p++) {
      if (!isSearchingDeeper && p > 0) break; // User cleared search or aborted
      
      setSearchProgress(Math.round(((p + 1) / searchLimit) * 100));
      
      try {
        const response = await fetch(`https://api.tvmaze.com/shows?page=${p}`);
        const data = await response.json();
        
        const matches = data
          .map(mapShowToMovie)
          .filter(m => m.title.toLowerCase().includes(term.toLowerCase()));
        
        if (matches.length > 0) {
          foundResults = [...foundResults, ...matches];
          setMovies(prev => [...prev, ...matches]);
          setFilteredMovies(prev => {
            // Avoid duplicates
            const existingIds = new Set(prev.map(m => m.id));
            const newOnes = matches.filter(m => !existingIds.has(m.id));
            return [...prev, ...newOnes];
          });
          
          // If we found enough results, stop
          if (foundResults.length >= 10) break;
        }
      } catch (e) {
        console.error("Deep search error at page", p, e);
        break;
      }
    }
    setIsSearchingDeeper(false);
  };

  useEffect(() => {
    fetchMovies(page === 0);
  }, [fetchMovies]);

  // Search local/remote logic
  useEffect(() => {
    if (!searchTerm) {
      setPage(0); // Reset pagination on clear search
      setHasMore(true);
    } else {
      // Small debounce for search could be added here
      const delaySearch = setTimeout(() => {
        fetchMovies(true);
      }, 500);
      return () => clearTimeout(delaySearch);
    }
  }, [searchTerm]);

  // Infinite Scroll Observer
  useEffect(() => {
    if (!hasMore || loading || searchTerm) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isInfiniteLoading) {
        setPage(prev => prev + 1);
      }
    }, { threshold: 1.0 });

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isInfiniteLoading, loading, searchTerm]);

  // useMemo para memorizar la lista renderizada de componentes de películas y evitar recalcularla en cada render (ej: al abrir modales)
  const renderedMovies = useMemo(() => {
    return filteredMovies.map((movie) => (
      <MovieCard 
        key={movie.id} 
        movie={movie} 
        onSave={handleSaveClick} 
        onReview={handleReviewClick}
      />
    ));
  }, [filteredMovies, handleSaveClick, handleReviewClick]);

  return (
    <div className="container-premium py-20 space-y-32">
      {/* Search Section Hero */}
      <section className="flex flex-col items-center justify-center text-center gap-12 relative px-4">
        <div className="space-y-6 max-w-4xl animate-in fade-in slide-in-from-bottom-10 duration-700">
          <h1 className="text-7xl font-black font-['Outfit'] tracking-tighter leading-tight text-white uppercase italic">
            CHUBBY<span className="text-primary italic animate-pulse-slow">MOVIELOVERS</span>
          </h1>
          <p className="text-2xl text-white/30 font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            Explora títulos, guarda tus favoritos y comenta lo que piensas.
          </p>
        </div>

        <div className="w-full max-w-4xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-accent/50 rounded-[2.5rem] blur opacity-10 group-hover:opacity-30 transition-all duration-500" />
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/20 transition-colors group-focus-within:text-primary" />
            <input
              type="text"
              placeholder="Buscar por título o género..."
              className="glass-input text-xl pl-16 py-7"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Results Grid Section */}
      <section className="px-4 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b-2 border-white/5 pb-8 relative overflow-hidden">
           <h2 className="text-4xl font-black font-['Outfit'] tracking-tight group uppercase italic">
             REcomendados
             <div className="h-1 w-20 bg-primary mt-2 rounded-full transform transition-transform group-hover:scale-x-150 origin-left" />
           </h2>
           <div className="flex items-center gap-4">
              <button 
                onClick={fetchMovies}
                className="p-3 bg-surface border border-white/5 rounded-2xl text-white/40 hover:text-primary hover:border-primary/30 transition-all flex items-center gap-2 group"
                title="Recargar películas"
              >
                 <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-700'}`} />
              </button>
              <div className="bg-surface/50 border border-white/5 px-6 py-2.5 rounded-2xl flex items-center gap-3">
                 <span className="text-sm font-bold uppercase tracking-widest text-primary">
                   {filteredMovies.length} Títulos Encontrados
                 </span>
              </div>
           </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-6">
            <Loader2 className="w-16 h-16 text-primary animate-spin relative" />
            <p className="text-white/20 text-sm font-black tracking-[0.4em] uppercase animate-pulse">Sincronizando...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-6 gap-x-8 gap-y-16">
            {renderedMovies}
          </div>
        )}

        {/* Sentinel for Infinite Scroll */}
        {hasMore && !searchTerm && (
          <div ref={sentinelRef} className="py-20 flex flex-col items-center gap-6">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">Cargando Galaxia de Cine...</span>
          </div>
        )}

        {!loading && filteredMovies.length === 0 && !isSearchingDeeper && (
          <div className="text-center py-40 space-y-6">
            <Film className="w-24 h-24 text-white/5 mx-auto" />
            <div className="space-y-2">
              <p className="text-white/40 text-2xl font-bold tracking-tight uppercase">Sin resultados</p>
              <p className="text-white/10 text-xs font-bold uppercase tracking-widest leading-loose">
                Hemos buscado en toda la base de datos global<br/>
                y no pudimos encontrar coincidencias exactas.
              </p>
            </div>
          </div>
        )}

        {isSearchingDeeper && filteredMovies.length === 0 && (
           <div className="flex flex-col items-center justify-center py-40 gap-10">
              <div className="relative">
                <Loader2 className="w-24 h-24 text-primary animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10px] font-black text-primary">{searchProgress}%</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3">
                 <p className="text-2xl font-black uppercase tracking-[0.4em] text-white italic animate-pulse">Buscando más profundo...</p>
                 <p className="text-xs font-bold uppercase tracking-widest text-primary/40">Escaneando miles de títulos en la red</p>
              </div>
           </div>
        )}
      </section>
      {/* Modal */}
      {selectedMovie && (
        <SaveToCategoryModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedMovie(null);
          }}
          movie={selectedMovie}
        />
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

export default Home;
