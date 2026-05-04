import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Film, Search, Bookmark, User, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { name: "Explorar", path: "/", icon: Search },
    { name: "Mis Listas", path: "/my-list", icon: Bookmark },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0c] border-b border-white/5 h-20">
      <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between px-6 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-xl">
             <Film className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black font-['Outfit'] tracking-tighter text-white lowercase">
            chubby<span className="text-primary">movielovers</span>
          </span>
        </Link>

        <div className="flex items-center gap-12">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 font-bold uppercase tracking-widest text-[10px] transition-colors ${
                  isActive ? "text-primary" : "text-white/40 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-6 animate-in slide-in-from-right-4 duration-500">
               <div className="flex items-center gap-3 text-white/40">
                  <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">{user.name}</span>
               </div>
               <button 
                onClick={logout}
                className="flex items-center gap-2 text-white/20 hover:text-red-500 transition-colors text-[9px] font-black uppercase tracking-widest group"
               >
                 <LogOut className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                 Salir
               </button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-2 bg-surface px-6 py-2.5 rounded-xl border border-white/5 hover:border-primary/30 transition-all text-[10px] font-black tracking-widest uppercase">
              <User className="w-4 h-4" />
              Ingresar
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
