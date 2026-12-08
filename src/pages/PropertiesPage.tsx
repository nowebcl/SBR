import React, { useState, useEffect } from 'react';
import { Search, ArrowUpDown, Sparkles, Building2, RefreshCw } from 'lucide-react';
import { Property } from '../types';
import { PropertyCard } from '../components/ui/PropertyCard';
import { getLiveProperties } from '../services/propertyService';
import { useNavigate } from 'react-router-dom';

interface PropertiesPageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  favorites,
  onToggleFavorite
}) => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOperation, setSelectedOperation] = useState<'Todos' | 'Venta' | 'Arriendo'>('Todos');
  const [selectedType, setSelectedType] = useState<string>('Todos');
  const [selectedComuna, setSelectedComuna] = useState<string>('Todas');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'newest'>('newest');

  useEffect(() => {
    window.scrollTo(0, 0);
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const { properties: liveProps } = await getLiveProperties();
    setProperties(liveProps);
    setLoading(false);
  };

  const filteredProperties = properties
    .filter((prop) => {
      // Operation filter
      if (selectedOperation !== 'Todos' && prop.operation !== selectedOperation) {
        return false;
      }
      // Type filter
      if (selectedType !== 'Todos' && prop.propertyType !== selectedType) {
        return false;
      }
      // Comuna filter
      if (selectedComuna !== 'Todas' && !prop.location.comuna.toLowerCase().includes(selectedComuna.toLowerCase())) {
        return false;
      }
      // Text search
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(query);
        const matchesLoc = `${prop.location.address} ${prop.location.comuna} ${prop.location.city}`.toLowerCase().includes(query);
        const matchesDesc = prop.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLoc && !matchesDesc) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceUF - b.priceUF;
      if (sortBy === 'price-desc') return b.priceUF - a.priceUF;
      return 0;
    });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-sbr-blue-dark via-sbr-blue to-sbr-blue-hover text-white py-16 lg:py-20 overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:24px_24px] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-sbr-orange px-4 py-1.5 rounded-full text-xs font-bold text-white uppercase tracking-wider mb-4 shadow-md">
            <Sparkles className="w-4 h-4 text-white" />
            <span>Portafolio Oficial SBR.cl</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-sm">
            Catálogo de Propiedades
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
            Explora nuestra cartera exclusiva de activos residenciales, oficinas corporativas y terrenos comerciales en Venta y Arriendo.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
        
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por título, sector, calle o características..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-slate-50/50"
              />
            </div>

            {/* Operation Type */}
            <div className="md:col-span-2">
              <select
                value={selectedOperation}
                onChange={(e: any) => setSelectedOperation(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-white font-medium text-slate-700"
              >
                <option value="Todos">Operación: Todas</option>
                <option value="Venta">En Venta</option>
                <option value="Arriendo">En Arriendo</option>
              </select>
            </div>

            {/* Property Type */}
            <div className="md:col-span-2">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-white font-medium text-slate-700"
              >
                <option value="Todos">Tipo: Todos</option>
                <option value="Casa">Casas / Mansiones</option>
                <option value="Oficina">Oficinas</option>
                <option value="Parcela">Terrenos / Sitios</option>
                <option value="Departamento">Departamentos</option>
              </select>
            </div>

            {/* Comuna */}
            <div className="md:col-span-2">
              <select
                value={selectedComuna}
                onChange={(e) => setSelectedComuna(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-white font-medium text-slate-700"
              >
                <option value="Todas">Comuna: Todas</option>
                <option value="Talca">Talca</option>
                <option value="Viña del Mar">Viña del Mar</option>
                <option value="Panguilemo">Panguilemo</option>
              </select>
            </div>

            {/* Sort by */}
            <div className="md:col-span-1">
              <button
                onClick={() => setSortBy(sortBy === 'price-asc' ? 'price-desc' : 'price-asc')}
                className="w-full h-full flex items-center justify-center p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
                title={`Ordenar: ${sortBy === 'price-asc' ? 'Menor precio' : 'Mayor precio'}`}
              >
                <ArrowUpDown className="w-4 h-4 text-sbr-blue" />
              </button>
            </div>

          </div>

          {/* Quick Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs text-slate-500">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-slate-700">Filtros rápidos:</span>
              <button
                onClick={() => { setSelectedOperation('Venta'); }}
                className={`px-3 py-1 rounded-full border transition-colors ${selectedOperation === 'Venta' ? 'bg-sbr-orange text-white border-sbr-orange font-bold' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}
              >
                Venta
              </button>
              <button
                onClick={() => { setSelectedOperation('Arriendo'); }}
                className={`px-3 py-1 rounded-full border transition-colors ${selectedOperation === 'Arriendo' ? 'bg-sbr-orange text-white border-sbr-orange font-bold' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}
              >
                Arriendo
              </button>
              <button
                onClick={() => { setSelectedType('Oficina'); }}
                className={`px-3 py-1 rounded-full border transition-colors ${selectedType === 'Oficina' ? 'bg-sbr-blue text-white border-sbr-blue font-bold' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}
              >
                Oficinas
              </button>
              <button
                onClick={() => { setSelectedType('Parcela'); }}
                className={`px-3 py-1 rounded-full border transition-colors ${selectedType === 'Parcela' ? 'bg-sbr-blue text-white border-sbr-blue font-bold' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}
              >
                Terrenos
              </button>
              {(selectedOperation !== 'Todos' || selectedType !== 'Todos' || selectedComuna !== 'Todas' || searchTerm) && (
                <button
                  onClick={() => {
                    setSelectedOperation('Todos');
                    setSelectedType('Todos');
                    setSelectedComuna('Todas');
                    setSearchTerm('');
                  }}
                  className="text-sbr-orange hover:underline font-bold ml-2"
                >
                  Limpiar filtros
                </button>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={loadData}
                className="inline-flex items-center space-x-1 text-slate-500 hover:text-slate-800"
                title="Actualizar listado desde base de datos"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Actualizar</span>
              </button>
              <span className="font-bold text-slate-800">
                {filteredProperties.length} {filteredProperties.length === 1 ? 'propiedad encontrada' : 'propiedades encontradas'}
              </span>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        {loading ? (
          <div className="py-20 text-center space-y-3">
            <div className="w-10 h-10 border-4 border-sbr-orange border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-slate-500 text-sm">Cargando propiedades en tiempo real desde la base de datos...</p>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No encontramos propiedades con esos filtros</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Intenta cambiar los parámetros de búsqueda o limpiar los filtros seleccionados para ver todo el catálogo.
            </p>
            <button
              onClick={() => {
                setSelectedOperation('Todos');
                setSelectedType('Todos');
                setSelectedComuna('Todas');
                setSearchTerm('');
              }}
              className="bg-sbr-orange text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow hover:bg-sbr-orange-hover"
            >
              Ver Todo el Catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProperties.map((property) => (
              <div 
                key={property.id} 
                onClick={() => navigate(`/propiedad/${property.id}`)}
                className="cursor-pointer"
              >
                <PropertyCard
                  property={property}
                  isFavorite={favorites.includes(property.id)}
                  onToggleFavorite={onToggleFavorite}
                  onQuickView={(p) => navigate(`/propiedad/${p.id}`)}
                />
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
