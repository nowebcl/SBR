import React, { useState, useEffect } from 'react';
import { Heart, Search, Menu, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  favoritesCount,
  onOpenFavorites,
  onOpenSearch,
  onOpenMobileMenu
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md py-2'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-100 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo SBR.cl */}
          <Link to="/" className="flex items-center group shrink-0 py-1">
            <img
              src="/logo.png"
              alt="SBR.cl - Servicios Bienes Raíces"
              className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 drop-shadow-sm ${
                isScrolled
                  ? 'h-16 sm:h-20 lg:h-[88px]'
                  : 'h-20 sm:h-24 lg:h-[108px]'
              }`}
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 font-medium text-[15px]">
            <Link
              to="/"
              className={`transition-colors ${
                isActive('/') ? 'text-sbr-orange font-bold' : 'text-slate-700 hover:text-sbr-orange'
              }`}
            >
              Inicio
            </Link>

            <Link
              to="/propiedades"
              className={`transition-colors ${
                isActive('/propiedades') ? 'text-sbr-orange font-bold' : 'text-slate-700 hover:text-sbr-blue'
              }`}
            >
              Propiedades
            </Link>

            <Link
              to="/nosotros"
              className={`transition-colors ${
                isActive('/nosotros') ? 'text-sbr-orange font-bold' : 'text-slate-700 hover:text-sbr-blue'
              }`}
            >
              Quiénes Somos
            </Link>

            <Link
              to="/servicios"
              className={`transition-colors ${
                isActive('/servicios') ? 'text-sbr-orange font-bold' : 'text-slate-700 hover:text-sbr-blue'
              }`}
            >
              Servicios
            </Link>

            <Link
              to="/contacto"
              className={`transition-colors ${
                isActive('/contacto') ? 'text-sbr-orange font-bold' : 'text-slate-700 hover:text-sbr-blue'
              }`}
            >
              Contacto
            </Link>
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Search Button */}
            <button
              onClick={onOpenSearch}
              aria-label="Buscar propiedades"
              className="p-2 rounded-full text-slate-600 hover:text-sbr-blue hover:bg-slate-100 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Favorites Icon */}
            <button
              onClick={onOpenFavorites}
              aria-label="Ver favoritos"
              className="p-2 rounded-full text-slate-600 hover:text-sbr-orange hover:bg-slate-100 transition-colors relative"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute top-0 right-0 bg-sbr-orange text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Admin Link Button */}
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm"
              title="Panel de Administración SBR"
            >
              <User className="w-3.5 h-3.5 text-sbr-orange" />
              <span>Administración</span>
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={onOpenMobileMenu}
              aria-label="Menú"
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
