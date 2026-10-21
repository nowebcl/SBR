import React from 'react';
import { Award, ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl z-10 border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                  alt="Propiedad de lujo SBR.cl"
                  className="w-full h-[320px] sm:h-[440px] lg:h-[480px] object-cover"
                />
              </div>

              {/* Secondary Overlapping Image */}
              <div className="hidden sm:block absolute -bottom-10 -right-8 w-60 h-64 rounded-2xl overflow-hidden shadow-xl z-20 border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80"
                  alt="Asesoría inmobiliaria SBR"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Experience Badge (20+ Años) */}
              <div className="absolute top-4 left-4 sm:top-6 sm:-left-8 z-30 bg-sbr-orange text-white p-4 sm:p-5 rounded-2xl shadow-xl max-w-[170px] sm:max-w-[200px]">
                <div className="flex items-center space-x-2">
                  <Award className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight">20+</span>
                </div>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-1 text-white/95 leading-tight">
                  Años de Trayectoria y Respaldo Financiero
                </p>
              </div>

              <div className="hidden sm:block absolute -bottom-6 -left-6 w-32 h-32 bg-sbr-blue/10 rounded-full blur-2xl -z-10" />
            </div>
          </div>

          {/* Right Column: About SBR Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-sbr-orange-50 px-3.5 py-1.5 rounded-full text-xs font-bold text-sbr-orange">
              <Building2 className="w-4 h-4" />
              <span>SBR.cl • Servicios de Bienes Raíces</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Más de Dos Décadas Transformando Oportunidades en <span className="text-sbr-orange">Patrimonio Activo</span>
            </h2>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Nuestra historia comenzó hace más de dos décadas con un propósito claro: redefinir la forma en que se abordan los negocios inmobiliarios, combinando rigor técnico, inteligencia de mercado y una visión financiera estratégica.
              </p>
              <p>
                Nuestros orígenes están fundamentados en la precisión del área bancaria de financiamiento hipotecario y valorizaciones de propiedades. Entendiendo desde el primer día que el verdadero valor de un inmueble radica en su potencial de rentabilidad, plusvalía y liquidez en el tiempo.
              </p>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm font-semibold text-slate-700">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                <span>Experiencia Bancaria e Hipotecaria</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                <span>Valoraciones y Tasaciones Técnicas</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                <span>Cobertura en toda la Región del Maule</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0" />
                <span>Validación Jurídica y Comercial</span>
              </div>
            </div>

            {/* CTA Button to Full Dedicated About Page */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link
                to="/nosotros"
                className="inline-flex items-center justify-center space-x-2 bg-sbr-blue hover:bg-sbr-blue-hover text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all group"
              >
                <span>Conoce Nuestra Historia Completa</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/contacto"
                className="inline-flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-7 py-3.5 rounded-xl font-bold text-sm transition-all"
              >
                <span>Hablar con un Asesor</span>
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
