import React, { useEffect } from 'react';
import { Award, ShieldCheck, TrendingUp, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <div className="relative bg-[#0F172A] text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:24px_24px] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-sbr-orange/20 border border-sbr-orange/40 px-4 py-1.5 rounded-full text-xs font-bold text-sbr-orange uppercase tracking-wider mb-6">
            <Award className="w-4 h-4 text-sbr-orange" />
            <span>Trayectoria • Respaldo • Precisión Financiera</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Quiénes Somos en <span className="text-sbr-orange">SBR.cl</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
            Más de dos décadas transformando oportunidades en patrimonio activo, combinando rigor técnico, inteligencia de mercado y visión financiera estratégica.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-50 px-3.5 py-1 rounded-full text-xs font-bold text-sbr-blue uppercase tracking-wider">
              <span>Nuestra Historia y Trayectoria</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Más de Dos Décadas de Experiencia Comprobada
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-base sm:text-lg">
              <p>
                Nuestra historia comenzó hace más de dos décadas con un propósito claro: redefinir la forma en que se abordan los negocios inmobiliarios, combinando rigor técnico, inteligencia de mercado y una visión financiera estratégica.
              </p>
              <p>
                A lo largo de estos <strong>20 años de trayectoria</strong>, hemos consolidado una sólida reputación en el ecosistema inmobiliario e inversionista, pasando de ser consultores especializados en análisis de activos a convertirnos en una plataforma integral de gestión, compraventa, valorización y asesoría en inversiones.
              </p>
              <p className="bg-white p-5 rounded-2xl border-l-4 border-sbr-orange shadow-sm text-slate-800 font-medium">
                "Nuestros orígenes están fundamentados en la precisión. Nacimos en el área bancaria de financiamiento hipotecario y de valorizaciones de propiedades. Entendiendo desde el primer día que el verdadero valor de un inmueble no se limita a su estructura física, sino a su potencial de rentabilidad, plusvalía y liquidez en el tiempo."
              </p>
              <p>
                A medida que el mercado evolucionó, respondimos a la necesidad de nuestros clientes por contar con un aliado estratégico que gestione todo el ciclo de vida del negocio inmobiliario. Somos <strong>SBR.cl, Servicios de Bienes Raíces</strong>: nuestra experiencia nos avala.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                alt="Propiedades corporativas SBR"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-8">
                <div className="text-white">
                  <span className="text-sbr-orange font-bold text-xs uppercase tracking-wider block">Región del Maule & Cobertura Nacional</span>
                  <p className="text-xl font-bold mt-1">Especialistas en Activos Residenciales, Comerciales e Industriales</p>
                </div>
              </div>
            </div>
            
            {/* 20 Years Badge */}
            <div className="absolute -bottom-6 -left-6 bg-sbr-orange text-white p-5 rounded-2xl shadow-xl flex items-center space-x-3">
              <span className="text-4xl font-extrabold">20+</span>
              <div className="text-xs uppercase font-bold tracking-wider leading-snug">
                Años de<br />Liderazgo
              </div>
            </div>
          </div>
        </div>

        {/* Misión y Visión */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-200/80 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 bg-sbr-blue-50 text-sbr-blue rounded-2xl flex items-center justify-center font-bold text-xl">
              <TrendingUp className="w-6 h-6 text-sbr-blue" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Nuestra Misión</h3>
            <p className="text-slate-600 leading-relaxed text-base">
              Maximizar el valor de la inversión inmobiliaria de nuestros clientes, ofreciendo soluciones estratégicas, asesoría comercial integral, y una gestión de compraventa ágil y eficiente, respaldada por el conocimiento profundo de los mercados.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-200/80 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 bg-sbr-orange-50 text-sbr-orange rounded-2xl flex items-center justify-center font-bold text-xl">
              <ShieldCheck className="w-6 h-6 text-sbr-orange" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Nuestra Visión</h3>
            <p className="text-slate-600 leading-relaxed text-base">
              Posicionarnos como la corredora de propiedades líder en innovación y eficiencia del sector, convirtiendo la experiencia de la compraventa mediante tecnología, inteligencia de mercado y altos estándares de negociación personalizada y profesional.
            </p>
          </div>
        </div>

        {/* 4 Pilares de Diferenciación */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-sbr-orange uppercase tracking-wider">Por Qué Elegirnos</span>
            <h2 className="text-3xl font-extrabold text-slate-900">Pilares Estratégicos que nos Definen</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-sbr-orange flex items-center justify-center font-bold text-lg">01</div>
              <h4 className="font-bold text-slate-900 text-lg">Experiencia Comprobada</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Más de 20 años analizando el comportamiento del mercado inmobiliario nos permiten anticipar tendencias, mitigar riesgos y estructurar valorizaciones altamente competitivas.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-sbr-blue flex items-center justify-center font-bold text-lg">02</div>
              <h4 className="font-bold text-slate-900 text-lg">Soluciones B2B</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Adaptamos nuestras estrategias tanto a la escala de inversionistas patrimoniales como a corporaciones que buscan optimizar su activo fijo.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-bold text-lg">03</div>
              <h4 className="font-bold text-slate-900 text-lg">Rigurosidad Técnica</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Garantizamos que cada compraventa o proyecto de gestión cuente con una validación jurídica y técnica impecable.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg">04</div>
              <h4 className="font-bold text-slate-900 text-lg">Enfoque en Rentabilidad</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Tratamos cada propiedad como lo que es: un activo financiero de alto valor estratégico para maximizar su retorno.
              </p>
            </div>
          </div>
        </div>

        {/* Broker Leadership & Cobertura */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold text-sbr-orange uppercase tracking-wider">Liderazgo & Representación</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">Mauricio Bittencourt Guitart</h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Broker SBR.cl / Servicios Bienes Raíces. Especialista en valoración financiera de activos, estructuración de negocios inmobiliarios e intermediación de alto patrimonio.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-sm text-slate-300">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-sbr-orange" />
                  <span>Calle 2 Norte 4754 Oficina 34, Talca, Región del Maule</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-sbr-orange" />
                  <span>+56 9 9299 0961</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-sbr-orange" />
                  <span>BITTENCOURT@SBR.cl</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link
                to="/propiedades"
                className="inline-flex items-center justify-center space-x-2 bg-sbr-orange hover:bg-sbr-orange-hover text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg"
              >
                <span>Ver Catálogo de Propiedades</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3.5 rounded-xl font-bold text-sm transition-all"
              >
                <span>Contactar Asesor</span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
