import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { TopBar } from './components/layout/TopBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { FavoritesDrawer } from './components/modals/FavoritesDrawer';
import { SearchModal } from './components/modals/SearchModal';
import { WhatsAppButton } from './components/ui/WhatsAppButton';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminPropertyNewPage } from './pages/admin/AdminPropertyNewPage';
import { AdminPropertyEditPage } from './pages/admin/AdminPropertyEditPage';

import { fallbackProperties } from './services/propertyService';

const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Favorites state
  const [favorites, setFavorites] = useState<string[]>(['a19f6h7mhzi4xmb']);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toggle favorite
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const favoriteProperties = fallbackProperties.filter((p) => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased selection:bg-sbr-orange selection:text-white">
      
      {/* Show Public Header only on non-admin routes */}
      {!isAdminRoute && (
        <>
          <TopBar />
          <Navbar
            favoritesCount={favorites.length}
            onOpenFavorites={() => setIsFavoritesOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          />
        </>
      )}

      {/* Main Routed Content */}
      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="/nosotros" element={<AboutPage />} />
          <Route path="/servicios" element={<ServicesPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route
            path="/propiedades"
            element={
              <PropertiesPage
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="/propiedad/:id" element={<PropertyDetailPage />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/propiedades/nueva" element={<AdminPropertyNewPage />} />
          <Route path="/admin/propiedades/editar/:id" element={<AdminPropertyEditPage />} />
        </Routes>
      </div>

      {/* Show Public Footer on non-admin routes */}
      {!isAdminRoute && <Footer />}

      {/* Floating WhatsApp Button */}
      {!isAdminRoute && <WhatsAppButton />}

      {/* Global Modals and Drawers */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favoriteProperties}
        onRemoveFavorite={handleToggleFavorite}
        onSelectProperty={() => setIsFavoritesOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        properties={fallbackProperties}
        onSelectProperty={() => setIsSearchOpen(false)}
      />

      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onScheduleVisit={() => setIsMobileMenuOpen(false)}
        onAddListing={() => setIsMobileMenuOpen(false)}
      />

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
