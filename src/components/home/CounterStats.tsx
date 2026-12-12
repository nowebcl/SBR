import React from 'react';
import { Award, Building2, TrendingUp, Users } from 'lucide-react';

export const CounterStats: React.FC = () => {
  return (
    <div className="bg-slate-900 text-white py-12 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          
          <div className="pt-4 lg:pt-0 space-y-1">
            <div className="flex items-center justify-center space-x-2 text-sbr-orange mb-2">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white">20+</div>
            <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">Años de Trayectoria</div>
            <p className="text-[11px] text-slate-500">Desde la banca a la asesoría integral</p>
          </div>

          <div className="pt-4 lg:pt-0 space-y-1">
            <div className="flex items-center justify-center space-x-2 text-sbr-blue mb-2">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white">+1.500</div>
            <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">Operaciones Concretadas</div>
            <p className="text-[11px] text-slate-500">Ventas, arriendos y tasaciones</p>
          </div>

          <div className="pt-4 lg:pt-0 space-y-1">
            <div className="flex items-center justify-center space-x-2 text-emerald-400 mb-2">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white">100%</div>
            <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">Rigor Técnico y Legal</div>
            <p className="text-[11px] text-slate-500">Valorizaciones y tasaciones de cada activo</p>
          </div>

          <div className="pt-4 lg:pt-0 space-y-1">
            <div className="flex items-center justify-center space-x-2 text-purple-400 mb-2">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white">TALCA</div>
            <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">Región del Maule, CHILE</div>
            <p className="text-[11px] text-slate-500">Operando desde el corazón de Talca</p>
          </div>

        </div>
      </div>
    </div>
  );
};
