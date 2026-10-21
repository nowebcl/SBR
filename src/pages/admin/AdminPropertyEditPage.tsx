import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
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
  AlertCircle,
  Trash2
} from 'lucide-react';
import { pb, isAdminAuthenticated, PBProperty, getPBImageUrl } from '../../lib/pocketbase';

export const AdminPropertyEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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

  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [imagesToDelete, setImagesToDelete] = useState<string[]>([]);

  const [featuresList, setFeaturesList] = useState<string[]>([]);
  const [featureInput, setFeatureInput] = useState('');

  // New Image files & previews
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<string[]>([]);

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin/login');
      return;
    }
    if (id) {
      loadProperty(id);
    }
  }, [id, navigate]);

  const loadProperty = async (propId: string) => {
    setLoading(true);
    try {
      const record = await pb.collection('properties').getOne<PBProperty>(propId);
      
      let feats: string[] = [];
      if (Array.isArray(record.features)) feats = record.features;
      else if (typeof record.features === 'string') {
        try { feats = JSON.parse(record.features); } catch { feats = [record.features]; }
      }

      setFormData({
        title: record.title || '',
        operation_type: record.operation_type || 'Venta',
        property_type: record.property_type || 'Casa',
        category: record.category || 'Residencial',
        price: String(record.price || ''),
        price_currency: record.price_currency || 'UF',
        price_formatted: record.price_formatted || '',
        location: record.location || '',
        commune: record.commune || 'Talca',
        region: record.region || 'Región del Maule',
        address: record.address || '',
        description: record.description || '',
        surface_total: record.surface_total ? String(record.surface_total) : '',
        surface_useful: record.surface_useful ? String(record.surface_useful) : '',
        bedrooms: record.bedrooms ? String(record.bedrooms) : '',
        bathrooms: record.bathrooms ? String(record.bathrooms) : '',
        parking_spots: record.parking_spots ? String(record.parking_spots) : '',
        storage_units: record.storage_units ? String(record.storage_units) : '',
        status: record.status || 'Disponible',
        featured: !!record.featured,
        source_url: record.source_url || '',
        agent_name: record.agent_name || 'Mauricio Bittencourt Guitart',
        agent_phone: record.agent_phone || '+56 9 9299 0961',
        agent_email: record.agent_email || 'CONTACTO@SBR.cl'
      });

      setExistingImages(record.images || []);
      setFeaturesList(feats);
    } catch (err: any) {
      console.error('Error loading property for edit:', err);
      setErrorMessage('No se pudo cargar la propiedad. Verifique su ID.');
    } finally {
      setLoading(false);
    }
  };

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

  const handleRemoveNewFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setFilePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMarkImageForDelete = (imgFilename: string) => {
    setImagesToDelete((prev) => [...prev, imgFilename]);
    setExistingImages((prev) => prev.filter((img) => img !== imgFilename));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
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

      // In PocketBase, to delete existing images during update:
      // use "images-" field with the filename
      imagesToDelete.forEach((fn) => {
        data.append('images-', fn);
      });

      // Append new files
      selectedFiles.forEach((file) => {
        data.append('images', file);
      });

      await pb.collection('properties').update(id, data);
      alert('¡Propiedad actualizada correctamente en la base de datos!');
      navigate('/admin');
    } catch (err: any) {
      console.error('Error updating property:', err);
      setErrorMessage(err?.message || 'Error al actualizar la propiedad en PocketBase.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4">
        <div className="w-10 h-10 border-4 border-sbr-orange border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-600 font-medium">Cargando datos de la propiedad...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-24">
      
      {/* Sticky Header */}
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
            <div className="hidden sm:block border-l border-slate-200 pl-3">
              <h1 className="text-base font-extrabold text-slate-900">
                Editar Propiedad (Página Completa)
              </h1>
              <span className="text-xs text-slate-400">ID: {id}</span>
            </div>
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
              className="inline-flex items-center space-x-2 bg-sbr-blue hover:bg-sbr-blue-hover text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Guardando Cambios...' : 'Guardar Cambios'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {errorMessage && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-sm flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column (8 cols) */}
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
                    Destacar en Portada
                  </label>
                </div>
              </div>
            </div>

            {/* Card 2: Price */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-sbr-orange" />
                <span>Precio y Formato</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Monto Numérico *
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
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
                    Texto Mostrado
                  </label>
                  <input
                    type="text"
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
                <span>Ubicación</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Comuna *
                  </label>
                  <input
                    type="text"
                    required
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
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Dirección
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                  />
                </div>
              </div>
            </div>

            {/* Card 4: Specs */}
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
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Dormitorios</label>
                  <input
                    type="number"
                    value={formData.bedrooms}
                    onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Baños</label>
                  <input
                    type="number"
                    value={formData.bathrooms}
                    onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Estac.</label>
                  <input
                    type="number"
                    value={formData.parking_spots}
                    onChange={(e) => setFormData({ ...formData, parking_spots: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Bodegas</label>
                  <input
                    type="number"
                    value={formData.storage_units}
                    onChange={(e) => setFormData({ ...formData, storage_units: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Card 5: Description & Features */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <FileText className="w-4 h-4 text-sbr-blue" />
                <span>Descripción Detallada</span>
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Descripción Comercial *
                </label>
                <textarea
                  rows={6}
                  required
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
                    placeholder="Ej. Climatización, Seguridad 24/7..."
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
                  value={formData.source_url}
                  onChange={(e) => setFormData({ ...formData, source_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Images (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Existing Images Box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center justify-between">
                <span>Fotos Actuales ({existingImages.length})</span>
              </h3>

              {existingImages.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No hay fotos guardadas actualmente.</p>
              ) : (
                <div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto p-1">
                  {existingImages.map((img) => (
                    <div key={img} className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 group border border-slate-200">
                      <img
                        src={getPBImageUrl({ id: id! }, img)}
                        alt="Foto guardada"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleMarkImageForDelete(img)}
                        className="absolute top-1 right-1 bg-rose-600 hover:bg-rose-700 text-white p-1 rounded-full opacity-90 transition-all shadow"
                        title="Eliminar esta foto"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upload Additional Images */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center space-x-2">
                <Upload className="w-4 h-4 text-sbr-orange" />
                <span>Agregar Nuevas Fotos</span>
              </h3>

              <div className="border-2 border-dashed border-slate-200 hover:border-sbr-orange rounded-2xl p-5 text-center transition-colors bg-slate-50/50 cursor-pointer">
                <input
                  type="file"
                  id="image-upload-edit"
                  multiple
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="image-upload-edit" className="cursor-pointer block space-y-1.5">
                  <div className="w-10 h-10 bg-orange-50 text-sbr-orange rounded-xl flex items-center justify-center mx-auto">
                    <Upload className="w-5 h-5 text-sbr-orange" />
                  </div>
                  <div className="text-xs font-bold text-slate-800">
                    Seleccionar fotos adicionales
                  </div>
                  <div className="text-[10px] text-slate-400">
                    JPG, PNG, WEBP
                  </div>
                </label>
              </div>

              {filePreviews.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700">
                    Nuevas a subir ({filePreviews.length}):
                  </span>
                  <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1">
                    {filePreviews.map((src, idx) => (
                      <div key={idx} className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                        <img src={src} alt="Preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveNewFile(idx)}
                          className="absolute top-1 right-1 bg-black/70 hover:bg-rose-600 text-white p-1 rounded-full opacity-90 transition-all"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Box */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4">
              <h4 className="font-bold text-sm">Guardar Modificaciones</h4>
              <p className="text-xs text-slate-400">
                Los cambios se reflejarán de inmediato en la base de datos de PocketBase y en la ficha pública.
              </p>

              <button
                type="submit"
                disabled={saving || !formData.title || !formData.price}
                className="w-full bg-sbr-blue hover:bg-sbr-blue-hover text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Guardando...' : 'Guardar y Actualizar'}</span>
              </button>
            </div>

          </div>

        </form>

      </main>
    </div>
  );
};
