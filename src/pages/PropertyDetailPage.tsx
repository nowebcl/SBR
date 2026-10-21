import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Bed, 
  Bath, 
  Square, 
  Car, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  ArrowLeft, 
  CheckCircle2, 
  MessageCircle, 
  Send, 
  Building2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Property } from '../types';
import { getLivePropertyById, submitContactInquiry } from '../services/propertyService';

export const PropertyDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [property, setProperty] = useState<Property | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Contact form
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id) {
      loadProperty(id);
    }
  }, [id]);

  const loadProperty = async (propId: string) => {
    setLoading(true);
    const prop = await getLivePropertyById(propId);
    setProperty(prop);
    setLoading(false);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!property) return;
    setIsSubmitting(true);
    const ok = await submitContactInquiry({
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: `Consulta por propiedad: ${property.title}`,
      property_title: property.title,
      message: form.message
    });
    setIsSubmitting(false);
    if (ok) {
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } else {
      alert('Error al enviar la consulta. Por favor contáctenos por WhatsApp directamente.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 border-4 border-sbr-orange border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-600 font-medium">Cargando detalles de la propiedad...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
        <Building2 className="w-16 h-16 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800">Propiedad no encontrada</h2>
        <p className="text-slate-500 mt-2 mb-6">La propiedad solicitada no está disponible o el identificador es incorrecto.</p>
        <Link
          to="/propiedades"
          className="bg-sbr-orange text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow hover:bg-sbr-orange-hover"
        >
          Volver al Catálogo
        </Link>
      </div>
    );
  }

  const images = property.images && property.images.length > 0 ? property.images : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'];
  const whatsappUrl = `https://wa.me/56992990961?text=${encodeURIComponent(`Hola Mauricio, estoy interesado en la propiedad "${property.title}" (Ref: ${property.id}). Deseo más información o coordinar una visita.`)}`;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Top Breadcrumb & Action Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center space-x-2 text-slate-600 hover:text-sbr-orange text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Catálogo</span>
          </button>

          <div className="flex items-center space-x-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-sm transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Directo</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Title & Header Specs */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-sbr-orange text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md">
              En {property.operation}
            </span>
            <span className="bg-sbr-blue text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md">
              {property.propertyType}
            </span>
            {property.tag && (
              <span className="bg-slate-100 text-slate-800 text-xs font-bold px-3 py-1 rounded-md">
                {property.tag}
              </span>
            )}
            <span className="text-xs text-slate-400 font-semibold ml-auto">
              Ref ID: {property.id}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                {property.title}
              </h1>
              <div className="flex items-center space-x-2 text-slate-500 text-sm mt-2">
                <MapPin className="w-4 h-4 text-sbr-orange shrink-0" />
                <span>{property.location.address}, {property.location.comuna}, {property.location.city}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-right shrink-0">
              <span className="text-xs text-slate-400 block font-bold uppercase tracking-wider">Precio de Publicación</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-sbr-orange">
                {property.operation === 'Venta' ? `UF ${property.priceUF.toLocaleString('es-CL')}` : `$${property.priceCLP.toLocaleString('es-CL')} / mes`}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {property.operation === 'Venta' ? `≈ $${property.priceCLP.toLocaleString('es-CL')} CLP` : `≈ UF ${property.priceUF} UF`}
              </div>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-950">
            <img
              src={images[activeImageIndex]}
              alt={property.title}
              className="w-full h-full object-contain sm:object-cover"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full backdrop-blur-sm transition-all"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev + 1) % images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full backdrop-blur-sm transition-all"
                  aria-label="Foto siguiente"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm font-semibold">
                  {activeImageIndex + 1} / {images.length} fotos
                </div>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-thin">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 sm:w-28 aspect-video rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx ? 'border-sbr-orange scale-95 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Specs & Description Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Info Column */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Quick Specs Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center">
              <div className="p-3 bg-slate-50 rounded-2xl">
                <Square className="w-5 h-5 text-sbr-blue mx-auto mb-1" />
                <span className="text-lg font-bold text-slate-800 block">{property.specs.areaM2} m²</span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Superficie</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl">
                <Bed className="w-5 h-5 text-sbr-blue mx-auto mb-1" />
                <span className="text-lg font-bold text-slate-800 block">{property.specs.bedrooms}</span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Dorms / Privados</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl">
                <Bath className="w-5 h-5 text-sbr-blue mx-auto mb-1" />
                <span className="text-lg font-bold text-slate-800 block">{property.specs.bathrooms}</span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Baños</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl">
                <Car className="w-5 h-5 text-sbr-blue mx-auto mb-1" />
                <span className="text-lg font-bold text-slate-800 block">{property.specs.parkings}</span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Estacionamientos</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                Descripción de la Propiedad
              </h3>
              <div className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line space-y-2">
                {property.description}
              </div>
            </div>

            {/* Features & Amenities */}
            {property.features && property.features.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Características y Equipamiento
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.features.map((feat, i) => (
                    <div key={i} className="flex items-center space-x-2.5 p-3 rounded-xl bg-slate-50 text-slate-700 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Original Source Reference */}
            <div className="bg-blue-50 border border-blue-200 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-bold text-sbr-blue uppercase tracking-wider">Publicación Verificada</span>
                <p className="text-sm font-semibold text-slate-800">
                  Propiedad gestionada por SBR.cl y publicada en Portal Inmobiliario
                </p>
              </div>
              <a
                href={property.location ? 'https://www.portalinmobiliario.com' : '#'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 bg-sbr-blue hover:bg-sbr-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all shrink-0"
              >
                <span>Ver Publicación en Portal Inmobiliario</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Broker & Contact Card */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Broker Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
              <div className="text-center space-y-3">
                <div className="w-20 h-20 rounded-full mx-auto overflow-hidden ring-4 ring-orange-100 shadow">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80"
                    alt="Mauricio Bittencourt Guitart"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900">Mauricio Bittencourt Guitart</h4>
                  <p className="text-xs text-sbr-orange font-bold uppercase tracking-wider">Broker SBR.cl • 20+ Años</p>
                  <p className="text-xs text-slate-500 mt-1">Servicios de Bienes Raíces</p>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-sbr-orange" />
                  <span>+56 9 9299 0961</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-sbr-orange" />
                  <span>CONTACTO@SBR.cl</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-sbr-orange" />
                  <span>Calle 2 Norte 4754 Of. 34, Talca</span>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contactar por WhatsApp</span>
              </a>
            </div>

            {/* Direct Visit / Inquiry Form */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h4 className="font-bold text-base text-slate-900">
                Agendar Visita o Consultar
              </h4>

              {submitted && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold text-center">
                  ✓ Consulta enviada. Te responderemos hoy mismo.
                </div>
              )}

              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Tu correo electrónico"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Teléfono / WhatsApp"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>
                <div>
                  <textarea
                    rows={3}
                    required
                    placeholder={`Hola, me interesa conocer más detalles de esta propiedad (${property.title})...`}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sbr-orange focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-sbr-orange hover:bg-sbr-orange-hover text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow transition-all flex items-center justify-center space-x-1.5 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}</span>
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
