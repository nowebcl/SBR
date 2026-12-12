import React from 'react';
import { 
  Building2, 
  TrendingUp, 
  BarChart3, 
  Scale, 
  ArrowRight,
  Briefcase
} from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'gestion-inteligencia',
    number: '01',
    title: 'Gestión e Inteligencia Inmobiliaria',
    description: 'Estudio continuo de ciclos de mercado, zonas de alta plusvalía, oportunidades de reconversión y estructuras de adquisición eficientes.',
    icon: Building2,
    color: 'bg-blue-50 text-sbr-blue',
    highlight: 'Inteligencia de Mercado'
  },
  {
    id: 'valorizaciones',
    number: '02',
    title: 'Valorizaciones y Tasaciones de Precisión',
    description: 'Respaldamos decisiones operativas y financieras complejas con valoraciones rigurosas para créditos hipotecarios, particiones y estructuración de portafolios.',
    icon: TrendingUp,
    color: 'bg-orange-50 text-sbr-orange',
    highlight: 'Valorizaciones y Tasaciones'
  },
  {
    id: 'inversiones',
    number: '03',
    title: 'Estructuración de Inversiones',
    description: 'Acompañamiento a inversionistas en la creación, optimización y diversificación de carteras con foco en rentabilidad (ROI) y control de riesgo.',
    icon: BarChart3,
    color: 'bg-emerald-50 text-emerald-600',
    highlight: 'Maximización ROI'
  },
  {
    id: 'compraventa',
    number: '04',
    title: 'Compraventa y Negociación Estratégica',
    description: 'Modelo comercial dinámico para intermediación de activos residenciales, comerciales e industriales con total resguardo notarial y legal.',
    icon: Scale,
    color: 'bg-purple-50 text-purple-600',
    highlight: 'Cierre Seguro'
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-sbr-blue-50 px-3.5 py-1.5 rounded-full text-xs font-bold text-sbr-blue uppercase tracking-wider">
              <Briefcase className="w-4 h-4 text-sbr-blue" />
              <span>Nuestras Especialidades</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Servicios Estratégicos con <span className="text-sbr-orange">20 Años de Respaldo</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Tratamos cada propiedad como lo que es: un activo financiero de alto valor estratégico para maximizar su rentabilidad.
            </p>
          </div>

          <Link
            to="/servicios"
            className="inline-flex items-center space-x-2 text-sbr-orange hover:text-sbr-orange-hover font-bold text-sm group shrink-0"
          >
            <span>Ver Todos los Servicios Detallados</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Services 4 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${item.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-300 font-mono">{item.number}</span>
                  </div>

                  <span className="inline-block text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {item.highlight}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-sbr-blue transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    to="/servicios"
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-sbr-blue hover:text-sbr-orange transition-colors"
                  >
                    <span>Conocer más</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
