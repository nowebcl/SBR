import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  TrendingUp, 
  BarChart3, 
  Scale, 
  CheckCircle2, 
  Send, 
  Briefcase
} from 'lucide-react';
import { submitContactInquiry } from '../services/propertyService';

export const ServicesPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Tasaciones de Precisión',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const ok = await submitContactInquiry({
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: `Solicitud de Servicio: ${form.service}`,
      message: form.message
    });
    setIsSubmitting(false);
    if (ok) {
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', service: 'Tasaciones de Precisión', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } else {
      alert('Hubo un inconveniente al enviar su solicitud. Por favor intente nuevamente o contáctenos por WhatsApp.');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="relative bg-[#0F172A] text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:24px_24px] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-sbr-blue/30 border border-sbr-blue/50 px-4 py-1.5 rounded-full text-xs font-bold text-blue-300 uppercase tracking-wider mb-6">
            <Briefcase className="w-4 h-4 text-sbr-blue" />
            <span>Servicios Profesionales Especializados</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Nuestros <span className="text-sbr-orange">Servicios</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
            Soluciones integrales de gestión inmobiliaria, tasaciones periciales, estructuración de portafolios e intermediación de activos con más de 20 años de respaldo.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
        
        {/* 4 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          
          {/* Service 1 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-sbr-blue flex items-center justify-center font-bold text-2xl">
                <Building2 className="w-7 h-7 text-sbr-blue" />
              </div>
              <span className="text-xs font-bold text-sbr-blue uppercase tracking-wider">Unidad de Negocio 01</span>
              <h3 className="text-2xl font-extrabold text-slate-900">Gestión e Inteligencia Inmobiliaria</h3>
              <p className="text-slate-600 leading-relaxed text-base">
                Durante dos décadas hemos estudiado los ciclos del mercado, identificando zonas de alta plusvalía, oportunidades de reconversión y estructuras de adquisición eficientes.
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                  <span>Análisis prospectivo de plusvalía y desarrollo urbano.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                  <span>Identificación de activos con potencial de reconversión.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                  <span>Estrategias de adquisición para particulares y empresas.</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center text-xs text-slate-500 font-semibold">
              <span>Cobertura: Residencial • Comercial • Terrenos</span>
            </div>
          </div>

          {/* Service 2 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 text-sbr-orange flex items-center justify-center font-bold text-2xl">
                <TrendingUp className="w-7 h-7 text-sbr-orange" />
              </div>
              <span className="text-xs font-bold text-sbr-orange uppercase tracking-wider">Unidad de Negocio 02</span>
              <h3 className="text-2xl font-extrabold text-slate-900">Valorizaciones y Tasaciones de Precisión</h3>
              <p className="text-slate-600 leading-relaxed text-base">
                Hemos respaldado decisiones operativas y financieras complejas mediante valoraciones rigurosas, sirviendo de soporte clave en negociaciones, procesos legales, créditos hipotecarios y estructuración de portafolios.
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-blue shrink-0" />
                  <span>Tasaciones técnicas bajo normas bancarias y de mercado.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-blue shrink-0" />
                  <span>Informes periciales para particiones y procesos judiciales.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-blue shrink-0" />
                  <span>Valoración de activos fijos industriales y agrícolas.</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center text-xs text-slate-500 font-semibold">
              <span>Origen: Experiencia Bancaria en Financiamiento e Hipotecas</span>
            </div>
          </div>

          {/* Service 3 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-2xl">
                <BarChart3 className="w-7 h-7 text-emerald-600" />
              </div>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Unidad de Negocio 03</span>
              <h3 className="text-2xl font-extrabold text-slate-900">Estructuración de Inversiones</h3>
              <p className="text-slate-600 leading-relaxed text-base">
                Acompañamos a inversionistas pequeños, medianos e institucionales en la creación, optimización y diversificación de sus portafolios inmobiliarios, priorizando siempre la maximización del retorno sobre la inversión y su control de riesgo.
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                  <span>Análisis de Cap Rate y flujos de caja proyectados.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                  <span>Optimización tributaria y financiera del portafolio.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                  <span>Diversificación entre renta residencial, oficinas y terrenos.</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center text-xs text-slate-500 font-semibold">
              <span>Objetivo: Maximización del ROI y Mitigación de Vacancia</span>
            </div>
          </div>

          {/* Service 4 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-2xl">
                <Scale className="w-7 h-7 text-purple-600" />
              </div>
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">Unidad de Negocio 04</span>
              <h3 className="text-2xl font-extrabold text-slate-900">Compraventa y Negociación Estratégica</h3>
              <p className="text-slate-600 leading-relaxed text-base">
                Integramos un modelo comercial moderno y dinámico para la intermediación de activos, acelerando los tiempos de cierre con total transparencia operativa y resguardo legal.
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-blue shrink-0" />
                  <span>Filtro comercial y calificación de compradores/arrendatarios.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-blue shrink-0" />
                  <span>Redacción de promesas y coordinación notarial/conservador.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sbr-blue shrink-0" />
                  <span>Difusión multicanal en portales líderes y redes privadas.</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center text-xs text-slate-500 font-semibold">
              <span>Garantía: Cierre Eficiente y Resguardo Notarial</span>
            </div>
          </div>

        </div>

        {/* Request Service Form */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-lg">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-sbr-orange uppercase tracking-wider">Atención Personalizada</span>
              <h3 className="text-3xl font-extrabold text-slate-900">Solicitar Asesoría o Servicio de Corretaje</h3>
              <p className="text-slate-600 text-sm sm:text-base">
                Completa el formulario y un especialista de SBR.cl se pondrá en contacto contigo a la brevedad.
              </p>
            </div>

            {submitted && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-center font-bold text-sm">
                ¡Gracias! Tu solicitud ha sido registrada correctamente. Nos comunicaremos contigo a la brevedad.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ej. Juan Pérez"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Correo Electrónico *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="correo@ejemplo.cl"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Teléfono o WhatsApp</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+56 9 1234 5678"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Servicio Requerido</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm bg-white"
                  >
                    <option value="Servicio de Corretaje">Servicio de Corretaje (Venta / Arriendo)</option>
                    <option value="Tasaciones de Precisión">Valorizaciones y Tasaciones de Precisión</option>
                    <option value="Gestión e Inteligencia Inmobiliaria">Gestión e Inteligencia Inmobiliaria</option>
                    <option value="Estructuración de Inversiones">Estructuración de Inversiones</option>
                    <option value="Compraventa y Negociación">Compraventa y Negociación Estratégica</option>
                    <option value="Otro">Otro requerimiento</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Detalles del Requerimiento / Propiedad *</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe brevemente el tipo de propiedad, ubicación, superficie o el objetivo de la asesoría..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm"
                />
              </div>

              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center space-x-2 bg-sbr-orange hover:bg-sbr-orange-hover text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};
