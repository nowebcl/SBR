import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { submitContactInquiry } from '../services/propertyService';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Consulta General',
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
    const ok = await submitContactInquiry(form);
    setIsSubmitting(false);
    if (ok) {
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', subject: 'Consulta General', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } else {
      alert('Ocurrió un error al enviar el mensaje. Por favor intente nuevamente o utilice WhatsApp.');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="relative bg-[#0F172A] text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:24px_24px] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-sbr-orange/20 border border-sbr-orange/40 px-4 py-1.5 rounded-full text-xs font-bold text-sbr-orange uppercase tracking-wider mb-6">
            <Phone className="w-4 h-4 text-sbr-orange" />
            <span>Canales de Atención Directa</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Contáctate con <span className="text-sbr-orange">SBR.cl</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
            Estamos a tu disposición para asesorarte en la compra, venta, tasación e inversión de propiedades en Talca y todo Chile.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-sbr-orange uppercase tracking-wider">Información Corporativa</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Nuestras Oficinas</h2>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Visítanos en nuestra oficina central o comunícate directamente con nuestro equipo de corredores y tasadores.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
              
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-sbr-orange flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-sbr-orange" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Dirección</h4>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Calle 2 Norte 4754, Oficina 34<br />
                    Talca, Región del Maule, Chile
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-sbr-blue flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-sbr-blue" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Horario de Atención</h4>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Lunes a Viernes: 09:00 a 18:00 hrs.
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Teléfono / WhatsApp</h4>
                  <a
                    href="https://wa.me/56992990961?text=Hola%20SBR.cl,%20deseo%20hacer%20una%20consulta."
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-sbr-orange hover:underline font-semibold block mt-0.5"
                  >
                    +56 9 9299 0961
                  </a>
                </div>
              </div>

              {/* Corporate Emails */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-purple-600" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">Correos Corporativos</h4>
                  <div className="text-sm text-slate-600 space-y-0.5">
                    <div>
                      <span className="font-medium text-slate-800">Contacto: </span>
                      <a href="mailto:CONTACTO@SBR.cl" className="hover:text-sbr-orange">CONTACTO@SBR.cl</a>
                    </div>
                    <div>
                      <span className="font-medium text-slate-800">Inversiones: </span>
                      <a href="mailto:INVERSIONES@SBR.cl" className="hover:text-sbr-orange">INVERSIONES@SBR.cl</a>
                    </div>
                    <div>
                      <span className="font-medium text-slate-800">Broker: </span>
                      <a href="mailto:BITTENCOURT@SBR.cl" className="hover:text-sbr-orange">BITTENCOURT@SBR.cl</a>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Direct WhatsApp Action Box */}
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white p-6 rounded-2xl shadow-md flex items-center justify-between">
              <div>
                <h4 className="font-bold text-base">¿Necesitas una respuesta inmediata?</h4>
                <p className="text-xs text-emerald-100 mt-1">Escríbenos directamente a nuestro WhatsApp oficial</p>
              </div>
              <a
                href="https://wa.me/56992990961?text=Hola%20Mauricio,%20vengo%20desde%20la%20página%20web%20de%20SBR.cl"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-emerald-700 hover:bg-emerald-50 px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 shadow transition-transform hover:scale-105"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md">
              <div className="space-y-2 mb-6">
                <span className="text-xs font-bold text-sbr-blue uppercase tracking-wider">Escríbenos</span>
                <h3 className="text-2xl font-extrabold text-slate-900">Envíanos un Mensaje</h3>
                <p className="text-slate-600 text-sm">
                  Responderemos a tu consulta a la mayor brevedad posible.
                </p>
              </div>

              {submitted && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-center font-bold text-sm">
                  ✓ Mensaje enviado con éxito. Un ejecutivo se pondrá en contacto contigo.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ej. Mauricio Silva"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Correo Electrónico *</label>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Teléfono / WhatsApp</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+56 9 1234 5678"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Asunto</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm bg-white"
                    >
                      <option value="Consulta General">Consulta General</option>
                      <option value="Comprar Propiedad">Deseo Comprar una Propiedad</option>
                      <option value="Vender Mi Propiedad">Deseo Vender Mi Propiedad</option>
                      <option value="Arrendar Propiedad">Deseo Arrendar una Propiedad</option>
                      <option value="Tasación Pericial">Solicitud de Tasación</option>
                      <option value="Asesoría en Inversión">Estructuración de Inversión</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Mensaje *</label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sbr-orange text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-sbr-orange hover:bg-sbr-orange-hover text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Enviando Mensaje...' : 'Enviar Mensaje'}</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
