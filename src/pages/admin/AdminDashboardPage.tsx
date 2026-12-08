import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Building2, 
  PlusCircle, 
  Edit, 
  Trash2, 
  Eye, 
  Search, 
  LogOut, 
  RefreshCw,
  ExternalLink,
  BookOpen,
  ShieldCheck,
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';
import { pb, isAdminAuthenticated, logoutAdmin, PBProperty, PBContactMessage, getPBImageUrl } from '../../lib/pocketbase';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<PBProperty[]>([]);
  const [messages, setMessages] = useState<PBContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'properties' | 'messages' | 'guide'>('properties');
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin/login');
      return;
    }
    loadData();
  }, [navigate]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [propsRes, msgsRes] = await Promise.all([
        pb.collection('properties').getFullList<PBProperty>({ sort: '-created' }).catch(() =>
          pb.collection('properties').getFullList<PBProperty>()
        ),
        pb.collection('contact_messages').getFullList<PBContactMessage>({ sort: '-created' }).catch(() =>
          pb.collection('contact_messages').getFullList<PBContactMessage>().catch(() => [])
        )
      ]);
      setProperties(propsRes || []);
      setMessages(msgsRes || []);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  const handleDeleteProperty = async (id: string, title: string) => {
    if (!window.confirm(`¿Estás seguro de que deseas eliminar permanentemente la propiedad:\n"${title}"?`)) {
      return;
    }
    setDeletingId(id);
    try {
      await pb.collection('properties').delete(id);
      setProperties((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      alert(`Error al eliminar: ${err?.message || 'No se pudo eliminar el registro'}`);
    } finally {
      setDeletingId(null);
    }
  };

  const filteredProperties = properties.filter((p) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      (p.location && p.location.toLowerCase().includes(q)) ||
      (p.commune && p.commune.toLowerCase().includes(q)) ||
      (p.property_type && p.property_type.toLowerCase().includes(q))
    );
  });

  const countSales = properties.filter((p) => p.operation_type === 'Venta').length;
  const countRentals = properties.filter((p) => p.operation_type === 'Arriendo').length;
  const countAvailable = properties.filter((p) => p.status === 'Disponible' || !p.status).length;

  return (
    <div className="min-h-screen bg-slate-100 pb-20">
      
      {/* Top Admin Bar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="/logoblanco.png" alt="SBR" className="h-9 w-auto" />
            <div className="hidden sm:block border-l border-slate-700 pl-3">
              <span className="text-xs font-bold text-sbr-orange uppercase tracking-wider block">Panel de Control</span>
              <span className="text-xs text-slate-400">admin@sbr.cl</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center space-x-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
            >
              <span>Ver Sitio Web</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center space-x-1.5 text-xs text-rose-300 hover:text-rose-200 bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1.5 rounded-lg border border-rose-500/30 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Propiedades</span>
            <div className="text-3xl font-extrabold text-slate-900 mt-1">{properties.length}</div>
            <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">Catálogo en PocketBase</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">En Venta</span>
            <div className="text-3xl font-extrabold text-sbr-orange mt-1">{countSales}</div>
            <span className="text-[11px] text-slate-500 mt-1 block">Activos para compraventa</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">En Arriendo</span>
            <div className="text-3xl font-extrabold text-sbr-blue mt-1">{countRentals}</div>
            <span className="text-[11px] text-slate-500 mt-1 block">{countAvailable} disponibles en total</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Mensajes Recibidos</span>
            <div className="text-3xl font-extrabold text-purple-600 mt-1">{messages.length}</div>
            <span className="text-[11px] text-slate-500 mt-1 block">Consultas web y visitas</span>
          </div>
        </div>

        {/* Action Header & Tabs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-2 bg-slate-200/80 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('properties')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'properties'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Propiedades ({properties.length})
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'messages'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mensajes & Consultas ({messages.length})
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              className={`inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'guide'
                  ? 'bg-white text-sbr-blue shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Guía de Uso</span>
            </button>
          </div>

          {activeTab === 'properties' && (
            <button
              onClick={() => navigate('/admin/propiedades/nueva')}
              className="inline-flex items-center space-x-2 bg-sbr-orange hover:bg-sbr-orange-hover text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all transform hover:-translate-y-0.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Publicar Nueva Propiedad</span>
            </button>
          )}
        </div>

        {/* Tab 1: Properties Table */}
        {activeTab === 'properties' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
            
            {/* Table Search & Refresh */}
            <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar en el catálogo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-sbr-orange"
                />
              </div>

              <button
                onClick={loadData}
                disabled={loading}
                className="inline-flex items-center space-x-1.5 text-xs text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-lg border border-slate-200 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Actualizar</span>
              </button>
            </div>

            {/* Table Body */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Inmueble</th>
                    <th className="py-3 px-4">Tipo & Operación</th>
                    <th className="py-3 px-4">Precio</th>
                    <th className="py-3 px-4">Ubicación</th>
                    <th className="py-3 px-4">Estado</th>
                    <th className="py-3 px-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400">
                        <div className="w-8 h-8 border-2 border-sbr-orange border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                        Cargando propiedades...
                      </td>
                    </tr>
                  ) : filteredProperties.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400">
                        No hay propiedades registradas o que coincidan con la búsqueda.
                      </td>
                    </tr>
                  ) : (
                    filteredProperties.map((p) => {
                      const firstImg = p.images && p.images.length > 0 ? getPBImageUrl(p, p.images[0]) : '';
                      return (
                        <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-14 h-11 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                                {firstImg ? (
                                  <img src={firstImg} alt={p.title} className="w-full h-full object-cover" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                                    <Building2 className="w-5 h-5" />
                                  </div>
                                )}
                              </div>
                              <div className="max-w-xs">
                                <span className="font-bold text-slate-900 block truncate" title={p.title}>
                                  {p.title}
                                </span>
                                <span className="text-[11px] text-slate-400">
                                  {p.images ? p.images.length : 0} fotos • Ref: {p.id}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <div className="space-y-0.5">
                              <span className={`inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                                p.operation_type === 'Venta' ? 'bg-orange-100 text-sbr-orange' : 'bg-blue-100 text-sbr-blue'
                              }`}>
                                {p.operation_type}
                              </span>
                              <div className="text-[11px] text-slate-600 font-medium">
                                {p.property_type}
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            {p.price_formatted || `${p.price_currency} ${p.price}`}
                          </td>

                          <td className="py-3.5 px-4 text-slate-600">
                            <div className="truncate max-w-[150px]" title={p.location}>
                              {p.commune || p.location || 'Talca'}
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                              {p.status || 'Disponible'}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              {/* Ver en Web */}
                              <Link
                                to={`/propiedad/${p.id}`}
                                target="_blank"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                                title="Ver ficha en el sitio"
                              >
                                <Eye className="w-4 h-4" />
                              </Link>

                              {/* Editar a PÁGINA COMPLETA */}
                              <button
                                onClick={() => navigate(`/admin/propiedades/editar/${p.id}`)}
                                className="p-1.5 rounded-lg text-sbr-blue hover:text-blue-700 hover:bg-blue-50 font-bold"
                                title="Editar propiedad (Página Completa)"
                              >
                                <Edit className="w-4 h-4" />
                              </button>

                              {/* Eliminar */}
                              <button
                                onClick={() => handleDeleteProperty(p.id, p.title)}
                                disabled={deletingId === p.id}
                                className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50"
                                title="Eliminar propiedad"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* Tab 2: Contact Messages Table */}
        {activeTab === 'messages' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-sm">Bandeja de Consultas y Solicitudes</h3>
              <button
                onClick={loadData}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center space-x-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Actualizar</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Fecha</th>
                    <th className="py-3 px-4">Cliente</th>
                    <th className="py-3 px-4">Contacto</th>
                    <th className="py-3 px-4">Asunto / Propiedad</th>
                    <th className="py-3 px-4">Mensaje</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {messages.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-400">
                        No hay mensajes de contacto registrados todavía.
                      </td>
                    </tr>
                  ) : (
                    messages.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                          {m.created ? new Date(m.created).toLocaleDateString('es-CL') : 'Hoy'}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          {m.name}
                        </td>
                        <td className="py-3.5 px-4 space-y-0.5">
                          <div className="text-slate-800 font-medium">{m.email}</div>
                          {m.phone && <div className="text-slate-500">{m.phone}</div>}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">
                          {m.subject || m.property_title || 'Consulta'}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 max-w-sm">
                          <p className="line-clamp-2">{m.message}</p>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Usage Guide for ADMINISTRACIÓN & PUBLICAR PROPIEDAD */}
        {activeTab === 'guide' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-bold text-sbr-orange uppercase tracking-wider">Documentación Operativa SBR.cl</span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                Guía de Uso: Botones Administración y Publicar Propiedad
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Manual rápido para gestionar el catálogo de propiedades, fotografías y consultas de clientes de manera segura.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Administración */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-sbr-orange flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">1. Botón "Administración"</h3>
                    <p className="text-xs text-slate-500">Ubicado en la barra de navegación principal y en el pie de página</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Es el acceso privado y protegido con usuario y contraseña para el equipo de <strong>SBR.cl</strong>. Desde este panel central puede controlar toda la plataforma:
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Ver métricas:</strong> Total de propiedades publicadas, activos en venta, en arriendo y mensajes recibidos.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Editar propiedades existentes:</strong> Haga clic en el ícono azul de lápiz para abrir la ficha a página completa, cambiar precios, descripción, estado (Disponible / Reservada / Vendida / Arrendada) o fotos.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Eliminar propiedades:</strong> El ícono rojo de papelera solicita confirmación antes de borrar permanentemente un registro.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Revisar consultas:</strong> En la pestaña <em>Mensajes & Consultas</em> se guardan automáticamente todos los formularios enviados desde Contacto, Servicios o Fichas de Propiedades.</span>
                  </li>
                </ul>
              </div>

              {/* Publicar Propiedad */}
              <div className="p-6 rounded-2xl bg-orange-50/50 border border-orange-200 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-sbr-orange text-white flex items-center justify-center shrink-0">
                    <PlusCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">2. Botón "Publicar Propiedad"</h3>
                    <p className="text-xs text-slate-500">Ubicado en la barra superior (TopBar) y dentro del Panel de Control</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Es un acceso directo para subir un nuevo inmueble al catálogo oficial de <strong>SBR.cl</strong> en una página completa (sin ventanas emergentes). Si aún no ha iniciado sesión, el sistema le pedirá autenticarse primero por seguridad.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0 mt-0.5" />
                    <span><strong>Datos obligatorios:</strong> Título, Operación (Venta o Arriendo), Tipo de Inmueble, Monto/Moneda (UF o CLP), Comuna y Descripción comercial.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0 mt-0.5" />
                    <span><strong>Fotografías múltiples:</strong> En la columna derecha puede cargar hasta 30 imágenes (JPG, PNG o WEBP) y previsualizarlas antes de guardar.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0 mt-0.5" />
                    <span><strong>Destacar en portada:</strong> Marque la casilla <em>Destacar en Portada</em> para que aparezca en el módulo principal del inicio.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sbr-orange shrink-0 mt-0.5" />
                    <span><strong>Publicación inmediata:</strong> Al hacer clic en <em>Guardar y Publicar</em>, el inmueble queda guardado en la base de datos y visible al instante en el sitio web.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Photography & Security note */}
            <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start space-x-3">
                <ImageIcon className="w-5 h-5 text-sbr-blue shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-700">
                  <strong className="text-slate-900">Seguridad de acceso:</strong> Solo los administradores autenticados pueden crear, editar o eliminar propiedades. Los visitantes públicos solo pueden navegar el catálogo y enviar consultas. Al terminar su gestión, utilice siempre el botón <strong>Cerrar Sesión</strong> en la esquina superior derecha.
                </div>
              </div>
              <button
                onClick={() => navigate('/admin/propiedades/nueva')}
                className="shrink-0 bg-sbr-orange hover:bg-sbr-orange-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-colors"
              >
                Ir a Publicar Propiedad
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
