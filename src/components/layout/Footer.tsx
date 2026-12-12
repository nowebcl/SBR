import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b132a] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src="/logoblanco.png"
                alt="SBR.cl - Servicios Bienes Raíces"
                className="h-20 sm:h-24 w-auto object-contain drop-shadow-sm"
              />
            </Link>
            <p className="text-sbr-orange font-bold text-xs uppercase tracking-wider">
              Servicios de Bienes Raíces • Más de 20 Años
            </p>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Especialistas en valoración de activos, compraventa estratégica, valorizaciones y tasaciones y asesoría en inversiones en Talca, la Región del Maule y todo Chile.
            </p>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-sbr-orange shrink-0" />
                <span>Calle 2 Norte 4754 Oficina 34, Talca, Región del Maule</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-sbr-orange shrink-0" />
                <a href="https://wa.me/56992990961" target="_blank" rel="noreferrer" className="hover:text-sbr-orange">
                  +56 9 9299 0961
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-sbr-orange shrink-0" />
                <span>CONTACTO@SBR.cl • INVERSIONES@SBR.cl</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-sbr-orange shrink-0" />
                <span>Lunes a Viernes: 09:00 a 18:00 hrs.</span>
              </div>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Navegación</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/propiedades" className="text-slate-400 hover:text-white transition-colors">
                  Catálogo de Propiedades
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="text-slate-400 hover:text-white transition-colors">
                  Quiénes Somos / Trayectoria
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="text-slate-400 hover:text-white transition-colors">
                  Nuestros Servicios
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-slate-400 hover:text-white transition-colors">
                  Contacto Directo
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-sbr-orange font-bold hover:underline transition-colors">
                  Acceso Administrador
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Services */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Servicios Clave</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>Gestión e Inteligencia Inmobiliaria</li>
              <li>Valorizaciones y Tasaciones de Precisión</li>
              <li>Estructuración de Inversiones</li>
              <li>Compraventa y Negociación Estratégica</li>
              <li>Asesoría Bancaria e Hipotecaria</li>
            </ul>
          </div>

          {/* Col 5: Broker Representation */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Broker Responsable</h4>
            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <span className="text-white font-bold block text-sm">Mauricio Bittencourt Guitart</span>
              <p className="text-slate-400">Broker SBR.cl / Servicios Bienes Raíces</p>
              <p className="text-sbr-orange font-semibold">Región del Maule, Chile</p>
              <div className="pt-2">
                <a
                  href="https://wa.me/56992990961"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-sbr-orange hover:bg-sbr-orange-hover text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-sm"
                >
                  Contactar por WhatsApp
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} SBR.cl - Servicios Bienes Raíces. Todos los derechos reservados.</p>
          <div className="flex items-center space-x-6">
            <Link to="/admin" className="hover:text-slate-300">
              Panel Administrativo
            </Link>
            <Link to="/contacto" className="hover:text-slate-300">
              Soporte
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
