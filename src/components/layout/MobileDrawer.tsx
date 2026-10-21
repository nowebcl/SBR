import React from 'react';
import { X, Phone, Mail, MapPin, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduleVisit: () => void;
  onAddListing: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Content */}
      <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <img
            src="/logo.png"
            alt="SBR.cl Logo"
            className="h-10 w-auto object-contain"
          />
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links */}
        <div className="py-4 px-6 flex flex-col space-y-4 text-base font-medium text-slate-800 border-b border-slate-100">
          <Link
            to="/"
            onClick={onClose}
            className="text-sbr-orange hover:text-sbr-orange-hover py-1 transition-colors font-bold"
          >
            Inicio
          </Link>
          <Link
            to="/propiedades"
            onClick={onClose}
            className="hover:text-sbr-blue py-1 transition-colors"
          >
            Propiedades
          </Link>
          <Link
            to="/nosotros"
            onClick={onClose}
            className="hover:text-sbr-blue py-1 transition-colors"
          >
            Quiénes Somos
          </Link>
          <Link
            to="/servicios"
            onClick={onClose}
            className="hover:text-sbr-blue py-1 transition-colors"
          >
            Servicios
          </Link>
          <Link
            to="/contacto"
            onClick={onClose}
            className="hover:text-sbr-blue py-1 transition-colors"
          >
            Contacto
          </Link>
          <Link
            to="/admin"
            onClick={onClose}
            className="flex items-center space-x-2 text-sbr-orange font-bold py-1 transition-colors"
          >
            <User className="w-4 h-4" />
            <span>Panel Administrador</span>
          </Link>
        </div>

        {/* Contact Info from requirements */}
        <div className="p-6 space-y-4 text-xs text-slate-600 mt-auto bg-slate-50">
          <div className="flex items-start space-x-2.5">
            <MapPin className="w-4 h-4 text-sbr-orange shrink-0 mt-0.5" />
            <span>Calle 2 Norte 4754 Of. 34, Talca</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <Phone className="w-4 h-4 text-sbr-orange shrink-0" />
            <span>+56 9 9299 0961</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <Mail className="w-4 h-4 text-sbr-orange shrink-0" />
            <span>CONTACTO@SBR.cl</span>
          </div>
        </div>

      </div>
    </div>
  );
};
