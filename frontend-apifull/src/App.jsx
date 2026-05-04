import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { MovieProvider } from "./context/MovieContext"; // Importamos el MovieProvider
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyList from "./pages/MyList";

function App() {
  return (
    <AuthProvider>
      <MovieProvider> {/* Envolvemos la app con el proveedor global de películas */}
        <BrowserRouter>
          {/* Background elements */}
          <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
            <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-primary/20 blur-[130px] rounded-full animate-pulse-slow" />
            <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-secondary/10 blur-[100px] rounded-full" />
          </div>

          <div className="min-h-screen">
            <Navbar />
            <main className="pt-24 pb-20">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/my-list" element={<MyList />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </MovieProvider>
    </AuthProvider>
  );
}

export default App;
