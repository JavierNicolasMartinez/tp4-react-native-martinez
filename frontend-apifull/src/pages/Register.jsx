import React, { useState } from "react";
import { UserPlus, Mail, Lock, User, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await register(name, email, password);
    
    if (result.success) {
      navigate("/");
    } else {
      setError(result.message || "Error al crear la cuenta");
    }
    setLoading(false);
  };

  return (
    <div className="container-premium py-24 min-h-[85vh] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[150px] pointer-events-none -z-10" />

      <div className="w-full max-w-lg">
        <div className="bg-surface relative p-12 md:p-16 rounded-[4rem] border-2 border-white/5 shadow-[0_0_80px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in duration-700">
          <div className="space-y-12 relative z-10">
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-black font-['Outfit'] tracking-tighter text-white uppercase">Registrarse</h1>
              <p className="text-xl text-white/20 font-medium tracking-tight">Únete a la comunidad cinéfila</p>
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-center text-sm font-bold animate-in fade-in slide-in-from-top-2">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] ml-2 font-['Outfit']">Nombre Completo</label>
                  <div className="relative group/input">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/20 transition-colors group-focus-within/input:text-primary" />
                    <input
                      type="text"
                      required
                      placeholder="Tu nombre..."
                      className="glass-input text-xl pl-16 py-7 border-none bg-background/50"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] ml-2 font-['Outfit']">Email</label>
                  <div className="relative group/input">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/20 transition-colors group-focus-within/input:text-primary" />
                    <input
                      type="email"
                      required
                      placeholder="tu@email.com"
                      className="glass-input text-xl pl-16 py-7 border-none bg-background/50"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] ml-2 font-['Outfit']">Clave</label>
                  <div className="relative group/input">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/20 transition-colors group-focus-within/input:text-primary" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      className="glass-input text-xl pl-16 py-7 border-none bg-background/50"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-6 top-1/2 -translate-y-1/2 text-white/10 hover:text-white transition-all transform hover:scale-110 active:scale-95"
                    >
                      {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                    </button>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full relative group/btn overflow-hidden rounded-[2rem] bg-white transform active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-primary transform scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left duration-700" />
                <div className="relative flex items-center justify-center gap-4 py-7 text-black group-hover:text-white transition-colors duration-500">
                  <span className="text-xl font-black uppercase tracking-[0.2em] font-['Outfit']">
                    {loading ? "Creando..." : "CREAR CUENTA"}
                  </span>
                  {loading ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <UserPlus className="w-6 h-6 transform transiton-transform group-hover:translate-x-3 duration-500" />
                  )}
                </div>
              </button>
            </form>

            <div className="flex flex-col items-center gap-6 pt-12 border-t border-white/5">
               <Link to="/login" className="text-primary hover:text-white transition-colors font-black text-xs uppercase tracking-[0.3em] font-['Outfit']">¿Ya tienes una cuenta? Inicia sesión</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
