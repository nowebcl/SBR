import React, { useState, useEffect } from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
import { PropertySearchBar } from '../components/home/PropertySearchBar';
import { CounterStats } from '../components/home/CounterStats';
import { FeaturedProperties } from '../components/home/FeaturedProperties';
import { FeaturedPropertySpotlight } from '../components/home/FeaturedPropertySpotlight';
import { AboutSection } from '../components/home/AboutSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { CtaBanner } from '../components/home/CtaBanner';
import { Property, FilterState } from '../types';
import { getLiveProperties } from '../services/propertyService';
import { useNavigate } from 'react-router-dom';

interface HomePageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  favorites,
  onToggleFavorite
}) => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);

  // Search filter for the bar on home
  const [filters, setFilters] = useState<FilterState>({
    operation: 'Todos',
    propertyType: '',
    comuna: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    loadProperties();
  }, []);

  const loadProperties = async () => {
    const { properties: liveProps } = await getLiveProperties();
    setProperties(liveProps);
  };

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleSearchClick = () => {
    navigate('/propiedades');
  };

  const spotlightProperty = properties.find((p) => p.featured) || properties[0];

  return (
    <div className="bg-white">
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Search Bar Module */}
      <div className="relative -mt-8 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PropertySearchBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onSearch={handleSearchClick}
          onResetFilters={() => setFilters({
            operation: 'Todos',
            propertyType: '',
            comuna: '',
            minPrice: '',
            maxPrice: '',
            bedrooms: ''
          })}
        />
      </div>

      {/* 3. Counter Stats */}
      <div className="mt-14">
        <CounterStats />
      </div>

      {/* 4. Featured Properties Grid */}
      <FeaturedProperties
        properties={properties}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        onQuickView={(p) => navigate(`/propiedad/${p.id}`)}
      />

      {/* 5. Spotlight Property */}
      {spotlightProperty && (
        <FeaturedPropertySpotlight
          property={spotlightProperty}
          onQuickView={(p) => navigate(`/propiedad/${p.id}`)}
          onScheduleVisit={() => navigate(`/propiedad/${spotlightProperty.id}`)}
        />
      )}

      {/* 6. About SBR Section */}
      <AboutSection />

      {/* 7. Services Section */}
      <ServicesSection />

      {/* 8. Testimonials Section */}
      <TestimonialsSection />

      {/* 9. CTA Banner */}
      <CtaBanner onScheduleVisit={() => navigate('/contacto')} />
    </div>
  );
};
