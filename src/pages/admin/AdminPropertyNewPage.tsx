import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Upload, 
  X, 
  Save, 
  Building2, 
  DollarSign, 
  MapPin, 
  Sparkles, 
  FileText,
  AlertCircle
} from 'lucide-react';
import { pb, isAdminAuthenticated } from '../../lib/pocketbase';

export const AdminPropertyNewPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin/login');
    }
  }, [navigate]);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    operation_type: 'Venta',
    property_type: 'Casa',
    category: 'Residencial',
    price: '',
    price_currency: 'UF',
    price_formatted: '',
    location: '',
    commune: 'Talca',
    region: 'Región del Maule',
    address: '',
    description: '',
    surface_total: '',
    surface_useful: '',
    bedrooms: '',
    bathrooms: '',
    parking_spots: '',
    storage_units: '',
    status: 'Disponible',
    featured: false,
    source_url: '',
    agent_name: 'Mauricio Bittencourt Guitart',
    agent_phone: '+56 9 9299 0961',
    agent_email: 'CONTACTO@SBR.cl'
  });

  const [featuresList, setFeaturesList] = useState<string[]>([
    'Excelente Conectividad',
    'Seguridad 24/7'
  ]);
  const [featureInput, setFeatureInput] = useState('');

  // Image files & previews
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<string[]>([]);
  
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAddFeature = () => {
    if (featureInput.trim() && !featuresList.includes(featureInput.trim())) {
      setFeaturesList([...featuresList, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (feat: string) => {
    setFeaturesList(featuresList.filter((f) => f !== feat));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...newFiles]);

      const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
      setFilePreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setFilePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMessage(null);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('operation_type', formData.operation_type);
      data.append('property_type', formData.property_type);
      data.append('category', formData.category);
      data.append('price', String(formData.price || 0));
      data.append('price_currency', formData.price_currency);
      
      const formattedPrice = formData.price_formatted.trim() || 
        (formData.price_currency === 'UF' ? `UF ${formData.price}` : `$${Number(formData.price).toLocaleString('es-CL')}`);
      data.append('price_formatted', formattedPrice);

      data.append('location', formData.location || `${formData.address}, ${formData.commune}`);
      data.append('commune', formData.commune);
      data.append('region', formData.region);
      data.append('address', formData.address);
      data.append('description', formData.description);

      if (formData.surface_total) data.append('surface_total', String(formData.surface_total));
      if (formData.surface_useful) data.append('surface_useful', String(formData.surface_useful));
      if (formData.bedrooms) data.append('bedrooms', String(formData.bedrooms));
      if (formData.bathrooms) data.append('bathrooms', String(formData.bathrooms));
      if (formData.parking_spots) data.append('parking_spots', String(formData.parking_spots));
      if (formData.storage_units) data.append('storage_units', String(formData.storage_units));

      data.append('status', formData.status);
      data.append('featured', String(formData.featured));
      data.append('features', JSON.stringify(featuresList));
      data.append('source_url', formData.source_url);
      data.append('agent_name', formData.agent_name);
      data.append('agent_phone', formData.agent_phone);
      data.append('agent_email', formData.agent_email);

      // Append files
      selectedFiles.forEach((file) => {
        data.append('images', file);
      });

      await pb.collection('properties').create(data);
      alert('¡Propiedad creada y publicada con éxito en la base de datos!');
      navigate('/admin');
    } catch (err: any) {
      console.error('Error creating property:', err);
      setErrorMessage(err?.message || 'Error al guardar la propiedad en PocketBase.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-24">
      
      {/* Sticky Sub-Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link
              to="/admin"
              className="inline-flex items-center space-x-1.5 text-xs text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg font-bold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al Panel</span>
            </Link>
            <h1 className="text-lg font-extrabold text-slate-900 hidden sm:block">
              Publicar Nueva Propiedad (Página Completa)
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-2"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={saving || !formData.title || !formData.price}
              className="inline-flex items-center space-x-2 bg-sbr-orange hover:bg-sbr-orange-hover text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Guardando en Base de Datos...' : 'Guardar y Publicar'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Form Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {errorMessage && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-sm flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Property Data (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Card 1: Basic Information */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-sbr-blue" />
                <span>Información Principal</span>
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Título de la Propiedad *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Oficina Premium 45 m² | Edificio Espacio Hacienda Talca"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Operación *
                  </label>
                  <select
                    value={formData.operation_type}
                    onChange={(e) => setFormData({ ...formData, operation_type: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-white font-medium"
                  >
                    <option value="Venta">Venta</option>
                    <option value="Arriendo">Arriendo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Tipo de Inmueble *
                  </label>
                  <select
                    value={formData.property_type}
                    onChange={(e) => setFormData({ ...formData, property_type: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-white font-medium"
                  >
                    <option value="Casa">Casa / Mansión</option>
                    <option value="Oficina">Oficina</option>
                    <option value="Departamento">Departamento</option>
                    <option value="Local Comercial">Local Comercial</option>
                    <option value="Terreno / Sitio">Terreno / Sitio</option>
                    <option value="Industrial / Galpón">Industrial / Galpón</option>
                    <option value="Agrícola">Agrícola / Parcela</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Categoría
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-white font-medium"
                  >
                    <option value="Residencial">Residencial</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Agrícola">Agrícola</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Estado
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-white"
                  >
                    <option value="Disponible">Disponible</option>
                    <option value="Reservada">Reservada</option>
                    <option value="Vendida">Vendida</option>
                    <option value="Arrendada">Arrendada</option>
                  </select>
                </div>

                <div className="flex items-center pt-6 space-x-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 text-sbr-orange rounded border-slate-300 focus:ring-sbr-orange"
                  />
                  <label htmlFor="featured" className="text-sm font-bold text-slate-700 cursor-pointer">
                    Destacar en Portada (Propiedad Destacada)
                  </label>
                </div>
              </div>
            </div>

            {/* Card 2: Price & Valuation */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-sbr-orange" />
                <span>Precio y Valorización</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Monto / Valor Numérico *
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="Ej. 19 ó 4500"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Moneda
                  </label>
                  <select
                    value={formData.price_currency}
                    onChange={(e) => setFormData({ ...formData, price_currency: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange bg-white font-medium"
                  >
                    <option value="UF">UF (Unidad de Fomento)</option>
                    <option value="CLP">CLP (Pesos Chilenos)</option>
                    <option value="$">$ (Dólar)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Texto Mostrado (Opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. UF 19 / mes"
                    value={formData.price_formatted}
                    onChange={(e) => setFormData({ ...formData, price_formatted: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                  />
                </div>
              </div>
            </div>

            {/* Card 3: Location */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Ubicación y Dirección</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Comuna *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Talca"
                    value={formData.commune}
                    onChange={(e) => setFormData({ ...formData, commune: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Región
                  </label>
                  <input
                    type="text"
                    placeholder="Región del Maule"
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Dirección / Calle y Número
                  </label>
                  <input
                    type="text"
                    placeholder="Avda. Pehuenche Norte 1161"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                  />
                </div>
              </div>
            </div>

            {/* Card 4: Quantitative Specs */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>Medidas y Superficies</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">M² Total</label>
                  <input
                    type="number"
                    step="any"
                    value={formData.surface_total}
                    onChange={(e) => setFormData({ ...formData, surface_total: e.target.value })}
                    placeholder="45"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">M² Útil</label>
                  <input
                    type="number"
                    step="any"
                    value={formData.surface_useful}
                    onChange={(e) => setFormData({ ...formData, surface_useful: e.target.value })}
                    placeholder="45"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Dorms / Privados</label>
                  <input
                    type="number"
                    value={formData.bedrooms}
                    onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                    placeholder="3"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Baños</label>
                  <input
                    type="number"
                    value={formData.bathrooms}
                    onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                    placeholder="2"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Estac.</label>
                  <input
                    type="number"
                    value={formData.parking_spots}
                    onChange={(e) => setFormData({ ...formData, parking_spots: e.target.value })}
                    placeholder="1"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Bodegas</label>
                  <input
                    type="number"
                    value={formData.storage_units}
                    onChange={(e) => setFormData({ ...formData, storage_units: e.target.value })}
                    placeholder="0"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Card 5: Description & Features */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <FileText className="w-4 h-4 text-sbr-blue" />
                <span>Descripción Detallada y Equipamiento</span>
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Descripción Comercial *
                </label>
                <textarea
                  rows={6}
                  required
                  placeholder="Detalla las características, estado de conservación, orientación, ventajas comerciales..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Características y Amenidades
                </label>
                <div className="flex items-center space-x-2 mb-3">
                  <input
                    type="text"
                    placeholder="Ej. Aire Acondicionado, Terraza, Quincho..."
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddFeature();
                      }
                    }}
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold"
                  >
                    + Agregar
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {featuresList.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center space-x-1.5 bg-slate-100 text-slate-800 text-xs px-3 py-1 rounded-full font-medium"
                    >
                      <span>{feat}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(feat)}
                        className="text-slate-400 hover:text-rose-500"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Enlace Fuente (Portal Inmobiliario / Original)
                </label>
                <input
                  type="url"
                  placeholder="https://www.portalinmobiliario.com/..."
                  value={formData.source_url}
                  onChange={(e) => setFormData({ ...formData, source_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Image Upload & Publishing Card (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Image Upload Box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <Upload className="w-4 h-4 text-sbr-orange" />
                <span>Fotografías del Inmueble</span>
              </h3>

              <div className="border-2 border-dashed border-slate-200 hover:border-sbr-orange rounded-2xl p-6 text-center transition-colors bg-slate-50/50 cursor-pointer">
                <input
                  type="file"
                  id="image-upload"
                  multiple
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="image-upload" className="cursor-pointer block space-y-2">
                  <div className="w-12 h-12 bg-orange-50 text-sbr-orange rounded-2xl flex items-center justify-center mx-auto">
                    <Upload className="w-6 h-6 text-sbr-orange" />
                  </div>
                  <div className="text-xs font-bold text-slate-800">
                    Haz clic para seleccionar imágenes
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Soporta JPG, PNG, WEBP (hasta 30 fotos)
                  </div>
                </label>
              </div>

              {/* Previews Grid */}
              {filePreviews.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700">
                    {filePreviews.length} {filePreviews.length === 1 ? 'imagen seleccionada' : 'imágenes seleccionadas'}:
                  </span>
                  <div className="grid grid-cols-3 gap-2 max-h-80 overflow-y-auto p-1">
                    {filePreviews.map((src, idx) => (
                      <div key={idx} className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 group border border-slate-200">
                        <img src={src} alt="Preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(idx)}
                          className="absolute top-1 right-1 bg-black/70 hover:bg-rose-600 text-white p-1 rounded-full opacity-90 transition-all"
                          title="Quitar foto"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Agent Info Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">
                Agente Responsable
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Nombre</label>
                  <input
                    type="text"
                    value={formData.agent_name}
                    onChange={(e) => setFormData({ ...formData, agent_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Teléfono</label>
                  <input
                    type="text"
                    value={formData.agent_phone}
                    onChange={(e) => setFormData({ ...formData, agent_phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Correo</label>
                  <input
                    type="email"
                    value={formData.agent_email}
                    onChange={(e) => setFormData({ ...formData, agent_email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Action Box */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4">
              <div className="space-y-1">
                <h4 className="font-bold text-sm">¿Todo listo para publicar?</h4>
                <p className="text-xs text-slate-400">
                  La propiedad se registrará en la base de datos de PocketBase y aparecerá de inmediato en el catálogo público.
                </p>
              </div>

              <button
                type="submit"
                disabled={saving || !formData.title || !formData.price}
                className="w-full bg-sbr-orange hover:bg-sbr-orange-hover text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Publicando...' : 'Publicar Inmueble'}</span>
              </button>
            </div>

          </div>

        </form>

      </main>
    </div>
  );
};
