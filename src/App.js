import React, { useState } from 'react';
import {
  LayoutDashboard, Settings, Coins, ListTree, Users,
  CreditCard, HelpCircle, FileText, FileSearch,
  Bell, User, Search, Plus, Filter,
  Eye, ChevronDown, ChevronRight, ArrowRight,
  Edit, PlusCircle, MoreVertical, Mail, Lock, EyeOff, LogOut
} from 'lucide-react';
import {
  TiposDocumentoView,
  TiposCuentaView,
  BancosView,
  CargosView,
  TiposCreditoView,
  TiposNovedadView,
  NivelRiesgoView,
  ConceptosCarteraView
} from './configuraciones';

// --- MOCK DATA (Datos de prueba para la interfaz) ---
const mockSolicitudes = [
  { id: '00000035', doc: '5051325761', cliente: 'RAUL MANGA', pagaduria: 'CREDITO PERSONAL', linea: 'LIBRANZAS Cpt SenT', monto: '$2.000.000', fecha: '2026-01-08', estado: 'PENDIENTE', origen: 'Linea' },
  { id: '00000034', doc: '70325761', cliente: 'JUANA VALENTINA PEREZ', pagaduria: 'CREDITO PERSONAL', linea: 'LIBRANZAS Cpt SenT', monto: '$2.000.000', fecha: '2025-12-15', estado: 'APROBADO', origen: 'Operador' },
  { id: '00000033', doc: '99325761', cliente: 'PEDRO CLIENTE VEGA', pagaduria: 'CREDITO PERSONAL', linea: 'LIBRANZAS Cpt SenT', monto: '$2.000.000', fecha: '2025-12-11', estado: 'APROBADO', origen: 'Operador' },
  { id: '00000032', doc: '70325761', cliente: 'JUANA VALENTINA PEREZ', pagaduria: 'CREDITO PERSONAL', linea: 'LIBRANZAS Cpt SenT', monto: '$500.000', fecha: '2025-12-11', estado: 'PENDIENTE', origen: 'Operador' },
  { id: '00000031', doc: '10106025761', cliente: 'SHAKIRA Cliente', pagaduria: 'CREDITO PERSONAL', linea: 'LIBRANZAS Cpt SenT', monto: '$2.000.000', fecha: '2025-12-11', estado: 'INCOMPLETO', origen: 'Operador' },
  { id: '00000025', doc: '72123456', cliente: 'Pepito Perez Perez', pagaduria: 'CREDITO PERSONAL', linea: 'CRÉDITO SIN CONCEPTOS', monto: '$2.580.000', fecha: '2025-11-12', estado: 'INCOMPLETO', origen: 'Linea' },
  { id: '00000016', doc: '1010101010', cliente: 'Elmo Pet Rocoyo McEre', pagaduria: 'CREDITO PERSONAL', linea: 'CRÉDITO CON Aval_Seg SV', monto: '$19.190.000', fecha: '2025-10-27', estado: 'APROBADO', origen: 'Linea' },
  { id: '00000007', doc: '99760325761', cliente: 'OSCR CLIENTE SOLICTANDO', pagaduria: 'CREDITO PERSONAL', linea: 'LIBRANZAS Cpt SenT', monto: '$2.000.000', fecha: '2025-10-22', estado: 'RECHAZADO', origen: 'Linea' },
];

const mockEtapas = [
  { id: '#1', titulo: 'SOLICITUD DEL CRÉDITO', desc: 'Etapa inicial de solicitud del crédito', creditos: 6, color: 'bg-blue-500', targetRoute: 'solicitudes' },
  { id: '#100', titulo: 'ESTUDIO Y APROBACIÓN', desc: 'Etapa de aprobación del crédito si los documentos y todo esta bien', creditos: 5, color: 'bg-indigo-500', targetRoute: 'estudios' },
  { id: '#200', titulo: 'DESEMBOLSO', desc: 'Se realizar el egreso en tesoreria', creditos: 24, color: 'bg-purple-500', targetRoute: 'dashboard' },
];

const mockClientes = [
  { id: '449', doc: '753123', nombre: 'Alejandro García Garay', celular: '', dir: 'Carrera 54 12', correo: 'Soporte2@lgdsas.com', estado: 'Activo' },
  { id: '448', doc: '753951', nombre: 'Raul Manga Cardoza', celular: '', dir: 'Carrera 54 # 67-97', correo: 'Soporte@lgdsas.com', estado: 'Activo' },
  { id: '447', doc: '8781405', nombre: 'LUIS CARLOS DOMINGUEZ', celular: '', dir: 'CALLE 42#43-146', correo: 'Luiscarlosdr1976@Hotmail.com', estado: 'Activo' },
  { id: '446', doc: '32874213', nombre: 'MILENA DEL CARMEN MOLINA', celular: '', dir: 'Calle 42#43-146', correo: 'Milenamm28@Hotmail.com', estado: 'Activo' }
];

const mockLineas = [
  { id: '26', detalle: 'CRÉDITO IC', tasa: '1.94', estado: 'Activo' },
  { id: '3', detalle: 'CRÉDITO SIN CONCEPTOS', tasa: '1.94', estado: 'Activo' },
  { id: '2', detalle: 'CRÉDITO CON Aval_Seg SV', tasa: '1.94', estado: 'Activo' },
  { id: '1', detalle: 'LIBRANZAS Cpt SenT', tasa: '1.94', estado: 'Activo' }
];

const mockConvenios = [
  { id: '17', razon: 'COLPENSIONES', nit: '900325760', tel: '3006573556', email: 'Text@Email.Com', dir: 'CARRERA 54 64-97', estado: 'Activo' },
  { id: '16', razon: 'IGDSAS', nit: '901042580', tel: '3187479', email: 'Soporte@Igdsas.com', dir: 'Call3 38', estado: 'Activo' },
  { id: '1', razon: 'CRÉDITO PERSONAL', nit: '890102018', tel: '', email: 'CorreoDePrueba@Gmail.Com', dir: '12141629', estado: 'Activo' }
];

const mockEstudios = [
  { id: '00000018', cliente: 'MAYRA BENITEZ CLIENTE', doc: '927325761', pagaduria: 'CREDITO PERSONAL', monto: '$2.000.000', inversion: '$2.428.400', fecha: '2025-11-10', condicion: 'PARA CREDITO' },
  { id: '00000015', cliente: 'MILENA DEL CARMEN MOLINA', doc: '32874213', pagaduria: 'CREDITO PERSONAL', monto: '$2.000.000', inversion: '$2.428.400', fecha: '2025-10-29', condicion: 'PARA CREDITO' },
  { id: '00000014', cliente: 'HEIDY CLIENTE FIGUEROA', doc: '924325761', pagaduria: 'CREDITO PERSONAL', monto: '$2.000.000', inversion: '$2.428.400', fecha: '2025-10-27', condicion: 'PARA CREDITO' },
  { id: '00000005', cliente: 'OMAIRA CLIENTE VENTIUNO', doc: '2131325761', pagaduria: 'CREDITO PERSONAL', monto: '$2.000.000', inversion: '$2.428.400', fecha: '2025-10-17', condicion: 'PARA CREDITO' }
];

const mockLibranzas = [
  { id: '00000001', cliente: 'JUAN PÉREZ GARCÍA', doc: '801234567', pagaduria: 'GOBIERNO NACIONAL', inversion: '$1.500.000', cuota: '$85.500', vendedor: 'CARLOS LÓPEZ', expedicion: '2024-01-15' },
  { id: '00000002', cliente: 'MARÍA RODRÍGUEZ', doc: '508765432', pagaduria: 'EMPRESA XYZ', inversion: '$2.000.000', cuota: '$114.000', vendedor: 'ANA MARTÍNEZ', expedicion: '2024-01-20' },
  { id: '00000003', cliente: 'PEDRO GONZÁLEZ', doc: '709876543', pagaduria: 'SECTOR EDUCATIVO', inversion: '$1.800.000', cuota: '$102.600', vendedor: 'LUIS HERRERA', expedicion: '2024-02-01' },
  { id: '00000004', cliente: 'LAURA DÍAZ', doc: '605432109', pagaduria: 'SALUD PÚBLICA', inversion: '$2.500.000', cuota: '$142.500', vendedor: 'SOFÍA RAMOS', expedicion: '2024-02-10' },
  { id: '00000005', cliente: 'CARLOS MENDOZA', doc: '401234567', pagaduria: 'TRANSPORTE URBANO', inversion: '$1.200.000', cuota: '$68.400', vendedor: 'DIEGO TORRES', expedicion: '2024-02-15' }
];



// --- COMPONENTE LOGIN ---
const LoginView = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulamos un inicio de sesión exitoso
    onLogin();
  };

  return (
    <div className="min-h-screen flex w-full bg-slate-50 font-sans text-slate-800 animate-in fade-in duration-500">

      {/* LADO IZQUIERDO: Visual / Branding */}
      <div className="hidden lg:flex w-1/2 relative bg-blue-700 overflow-hidden items-center justify-center flex-col">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
            <polygon fill="white" points="0,100 100,0 100,100" />
          </svg>
        </div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-800 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

        <div className="relative z-10 text-white max-w-lg px-12 text-center">
          <div className="mb-8">
            <img src="/Brevecredito.png" alt="Brevecredito" className="w-20 h-20 mx-auto mb-4" />
          </div>
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Bienvenido de nuevo</h1>
          <p className="text-blue-100 text-lg leading-relaxed">
            Estás a unos clics de tener el control total sobre los recursos y la gestión operativa de tu empresa.
          </p>
          <div className="mt-12 flex justify-center gap-4">
            <div className="h-2 w-12 bg-white rounded-full"></div>
            <div className="h-2 w-2 bg-white/40 rounded-full"></div>
            <div className="h-2 w-2 bg-white/40 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* LADO DERECHO: Formulario */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-10">
            <img src="/Logo.png" alt="IGD Plus Logo" className="w-10 h-10 rounded-lg" />
            <span className="text-2xl font-bold text-slate-800 tracking-tight">IGD <span className="text-blue-600">Plus</span></span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8 sm:p-10 border border-slate-100">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Iniciar Sesión</h2>
              <p className="text-slate-500 text-sm">Ingresa tus credenciales para acceder a tu panel.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="email">Usuario o Correo</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    id="email" type="text" value={email} onChange={(e) => setEmail(e.target.value)} required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all placeholder:text-slate-400"
                    placeholder="ejemplo@empresa.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="password">Contraseña</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                    <Lock size={18} />
                  </div>
                  <input
                    id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required
                    className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all placeholder:text-slate-400"
                    placeholder="â¢â¢â¢â¢â¢â¢â¢â¢"
                  />
                  <button
                    type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center">
                  <input id="remember-me" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded cursor-pointer" />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer">Recordarme</label>
                </div>
                <div className="text-sm">
                  <button type="button" className="font-medium text-blue-600 hover:text-orange-500 transition-colors">¿Olvidó su contraseña?</button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 mt-6 py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-all active:scale-[0.98]"
              >
                Ingresar al sistema
                <ChevronRight size={18} />
              </button>
            </form>
          </div>

          <p className="text-center text-sm text-slate-500 mt-8">
            © {new Date().getFullYear()} IGD Plus. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENTE PRINCIPAL DEL PANEL (Dashboard) ---
const MainAppView = ({ onLogout }) => {
  // Inicializamos activeRoute en 'dashboard' para que sea la vista por defecto al entrar
  const [activeRoute, setActiveRoute] = useState('dashboard');
  const [isCreditosOpen, setIsCreditosOpen] = useState(true);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Helper para los colores de estado en la tabla
  const getStatusBadge = (estado) => {
    switch (estado) {
      case 'APROBADO': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'PENDIENTE': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'INCOMPLETO': return 'bg-slate-100 text-slate-600 border-slate-200';
      case 'RECHAZADO': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  // Componente Reusable: Menú de Acciones (Dropdown)
  const ActionMenu = ({ items }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="relative flex justify-end">
        <button
          onClick={() => setIsOpen(!isOpen)}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          title="Acciones"
        >
          <MoreVertical size={18} />
        </button>

        {isOpen && (
          <div className="absolute right-6 top-0 mt-1 w-48 bg-white rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] border border-slate-100 z-[100] py-1.5 animate-in fade-in zoom-in-95 duration-100">
            <div className="px-4 py-1.5 border-b border-slate-50 mb-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Acciones</span>
            </div>
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-700 flex items-center gap-3 transition-colors"
                >
                  {Icon && <Icon size={16} className="text-slate-400 group-hover:text-blue-600" />}
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    );
  };

  // --- VISTAS DEL PANEL ---
  const DashboardView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Tarjetas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-blue-200 group cursor-pointer">
          <div className="p-4 bg-blue-50 rounded-xl text-blue-600 transition-all duration-300 group-hover:bg-blue-100 group-hover:scale-110">
            <FileText size={28} className="transition-transform duration-300 group-hover:rotate-12" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 transition-colors duration-300 group-hover:text-blue-600">Solicitudes Hoy</p>
            <p className="text-2xl font-bold text-slate-800 transition-transform duration-300 group-hover:scale-105">124</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-emerald-200 group cursor-pointer">
          <div className="p-4 bg-emerald-50 rounded-xl text-emerald-600 transition-all duration-300 group-hover:bg-emerald-100 group-hover:scale-110">
            <Coins size={28} className="transition-transform duration-300 group-hover:rotate-12" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 transition-colors duration-300 group-hover:text-emerald-600">Monto Aprobado</p>
            <p className="text-2xl font-bold text-slate-800 transition-transform duration-300 group-hover:scale-105">$45.2M</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-amber-200 group cursor-pointer">
          <div className="p-4 bg-amber-50 rounded-xl text-amber-600 transition-all duration-300 group-hover:bg-amber-100 group-hover:scale-110">
            <Bell size={28} className="transition-transform duration-300 group-hover:rotate-12 animate-pulse" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 transition-colors duration-300 group-hover:text-amber-600">Pendientes de Revisión</p>
            <p className="text-2xl font-bold text-slate-800 transition-transform duration-300 group-hover:scale-105">38</p>
          </div>
        </div>
      </div>

      {/* Sección de Etapas - Resumen Informativo */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-800">Resumen de Etapas del Proceso</h2>
          <span className="text-sm text-slate-500">Total de créditos activos: 35</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockEtapas.map((etapa, idx) => (
            <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-100 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:border-slate-200 group cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${etapa.color}`}></div>
                  <span className="text-xs font-semibold text-slate-600">{etapa.id}</span>
                </div>
                <span className="text-2xl font-bold text-slate-800 transition-transform duration-300 group-hover:scale-105">{etapa.creditos}</span>
              </div>
              <h3 className="text-sm font-medium text-slate-700 mb-1 transition-colors duration-300 group-hover:text-blue-600">{etapa.titulo}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{etapa.desc}</p>
              <div className="mt-3 pt-3 border-t border-slate-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Créditos activos</span>
                  <span className="font-semibold text-slate-600">{Math.round((etapa.creditos / 35) * 100)}%</span>
                </div>
                <div className="mt-2 w-full bg-slate-200 rounded-full h-1.5">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${etapa.color}`}
                    style={{ width: `${(etapa.creditos / 35) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Área de Gráficos */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-96 flex flex-col items-center justify-center text-slate-400 transition-all duration-300 hover:shadow-lg hover:border-slate-300 group cursor-pointer">
        <LayoutDashboard size={48} className="mb-4 opacity-20 transition-all duration-300 group-hover:opacity-40 group-hover:scale-110 group-hover:rotate-6" />
        <p className="transition-colors duration-300 group-hover:text-slate-500">Área de gráficos y estadísticas del sistema</p>
      </div>
    </div>
  );

  const EtapasView = () => (
    <div className="flex flex-wrap gap-6">
      {mockEtapas.map((etapa, idx) => (
        <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 w-full md:w-80 overflow-hidden flex flex-col transition-all hover:shadow-md hover:-translate-y-1">
          <div className={`h-1.5 w-full ${etapa.color}`}></div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-slate-800 text-sm leading-tight pr-4">{etapa.titulo}</h3>
              <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-600">
                {etapa.id}
              </span>
            </div>
            <p className="text-sm text-slate-500 flex-1 mb-6">{etapa.desc}</p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
              <button
                onClick={() => etapa.targetRoute && setActiveRoute(etapa.targetRoute)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm font-semibold transition-colors cursor-pointer group"
              >
                Créditos: {etapa.creditos}
                {etapa.targetRoute && <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1" />}
              </button>
              <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors rounded-full hover:bg-slate-50">
                <Eye size={18} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const SolicitudesView = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Mostrando <strong className="text-slate-800">10</strong> de 10 registros</span>
        </div>
        <div className="flex w-full sm:w-auto items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text" placeholder="Buscar solicitud..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 rounded-lg text-sm font-medium transition-all">
            <Filter size={16} /> <span className="hidden sm:inline">Filtros</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm shadow-emerald-200 rounded-lg text-sm font-medium transition-all">
            <Plus size={16} /> <span className="hidden sm:inline">Crear</span>
          </button>
        </div>
      </div>
      <div className="overflow-x-auto min-h-[250px]">
        <table className="w-full text-left border-collapse min-w-max">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              {['Consecutivo', 'Documento', 'Cliente', 'Pagaduría', 'Línea', 'Monto', 'Fecha', 'Estado', 'Origen', 'Acciones'].map((header, i) => (
                <th key={i} className="py-3.5 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockSolicitudes.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                <td className="py-3 px-4 text-sm font-medium text-slate-700">{row.id}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.doc}</td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800">
                  <div className="max-w-[150px] truncate" title={row.cliente}>{row.cliente}</div>
                </td>
                <td className="py-3 px-4 text-sm text-slate-500 text-xs">
                  <span className="bg-slate-100 px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider">{row.pagaduria}</span>
                </td>
                <td className="py-3 px-4 text-sm text-slate-600"><div className="max-w-[150px] truncate">{row.linea}</div></td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800">{row.monto}</td>
                <td className="py-3 px-4 text-sm text-slate-500">{row.fecha}</td>
                <td className="py-3 px-4 text-sm">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadge(row.estado)}`}>
                    {row.estado}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-slate-500">{row.origen}</td>
                <td className="py-3 px-4 text-sm text-right relative">
                  <ActionMenu items={[
                    { label: 'Visualizar', icon: Eye },
                    { label: 'Cargar Adicionales', icon: Edit },
                    { label: 'Crear Estudio', icon: PlusCircle }
                  ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-white">
        <button className="px-3 py-1.5 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50 disabled:opacity-50" disabled>Anterior</button>
        <div className="flex gap-1">
          <button className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-lg text-sm font-bold shadow-sm shadow-blue-200">1</button>
          <button className="w-8 h-8 flex items-center justify-center text-slate-600 rounded-lg text-sm hover:bg-slate-100">2</button>
          <button className="w-8 h-8 flex items-center justify-center text-slate-600 rounded-lg text-sm hover:bg-slate-100">3</button>
        </div>
        <button className="px-3 py-1.5 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">Siguiente</button>
      </div>
    </div>
  );

  const TableToolbar = ({ total, title }) => (
    <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-500">Mostrando <strong className="text-slate-800">{total}</strong> de {total} registros</span>
      </div>
      <div className="flex w-full sm:w-auto items-center gap-3">
        <div className="relative flex-1 sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input type="text" placeholder="Buscar..." className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
        </div>
        {title === 'estudios' && (
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 rounded-lg text-sm font-medium transition-all">
            <Filter size={16} /> <span className="hidden sm:inline">Filtros</span>
          </button>
        )}
        <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm shadow-emerald-200 rounded-lg text-sm font-medium transition-all">
          <Plus size={16} /> <span className="hidden sm:inline">Crear</span>
        </button>
      </div>
    </div>
  );

  const ActivoBadge = () => (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Activo
    </span>
  );

  const ClientesView = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
      <TableToolbar total={mockClientes.length} title="clientes" />
      <div className="overflow-x-auto min-h-[250px]">
        <table className="w-full text-left border-collapse min-w-max">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              {['Id', 'Documento', 'Nombre', 'Celular', 'Direccion', 'Correo', 'Estado', 'Acciones'].map((h, i) => (
                <th key={i} className="py-3.5 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockClientes.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-slate-700">{row.id}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.doc}</td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800">{row.nombre}</td>
                <td className="py-3 px-4 text-sm text-slate-500">{row.celular}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.dir}</td>
                <td className="py-3 px-4 text-sm text-slate-500">{row.correo}</td>
                <td className="py-3 px-4 text-sm"><ActivoBadge /></td>
                <td className="py-3 px-4 text-sm text-right relative">
                  <ActionMenu items={[
                    { label: 'Visualizar', icon: Eye },
                    { label: 'Editar', icon: Edit },
                    { label: 'Convenios', icon: HelpCircle }
                  ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const LineasView = () => {
    const [selectedLinea, setSelectedLinea] = useState(null);
    const [showDetails, setShowDetails] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [paramMode, setParamMode] = useState(false);

    const handleVisualizar = (linea) => {
      setSelectedLinea(linea);
      setShowDetails(true);
      setEditMode(false);
      setParamMode(false);
    };

    const handleEditar = (linea) => {
      setSelectedLinea(linea);
      setShowDetails(true);
      setEditMode(true);
      setParamMode(false);
    };

    const handleParametros = (linea) => {
      setSelectedLinea(linea);
      setShowDetails(true);
      setEditMode(false);
      setParamMode(true);
    };

    return (
      <>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
          <TableToolbar total={mockLineas.length} title="lineas" />
          <div className="overflow-x-auto min-h-[200px]">
            <table className="w-full text-left border-collapse min-w-max">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200">
                  {['ID', 'Detalles', 'Tasa', 'Estado', 'Acciones'].map((h, i) => (
                    <th key={i} className="py-3.5 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mockLineas.map((row, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-slate-700">{row.id}</td>
                    <td className="py-3 px-4 text-sm font-medium text-slate-800">{row.detalle}</td>
                    <td className="py-3 px-4 text-sm text-slate-600">{row.tasa}</td>
                    <td className="py-3 px-4 text-sm"><ActivoBadge /></td>
                    <td className="py-3 px-4 text-sm text-right relative">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleVisualizar(row)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm font-medium transition-colors"
                        >
                          <Eye size={14} /> Visualizar
                        </button>
                        <button
                          onClick={() => handleEditar(row)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg text-sm font-medium transition-colors"
                        >
                          <Edit size={14} /> Editar
                        </button>
                        <button
                          onClick={() => handleParametros(row)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-600 hover:bg-purple-100 rounded-lg text-sm font-medium transition-colors"
                        >
                          <Settings size={14} /> Parámetros
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal de Visualización Detallada */}
        {showDetails && selectedLinea && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
              {/* Header */}
              <div className={`${editMode ? 'bg-gradient-to-r from-emerald-600 to-emerald-700' : paramMode ? 'bg-gradient-to-r from-purple-600 to-purple-700' : 'bg-gradient-to-r from-blue-600 to-blue-700'} p-6 rounded-t-2xl text-white`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      {editMode ? 'Editar Línea de Crédito' : paramMode ? 'Parámetros de Línea' : 'Línea de Crédito'}
                    </h2>
                    <p className={`${editMode ? 'text-emerald-100' : paramMode ? 'text-purple-100' : 'text-blue-100'}`}>
                      {editMode ? 'Modifica la información de la línea de crédito' : paramMode ? 'Configura los parámetros del producto' : 'Información completa de la línea de crédito'}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowDetails(false)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Contenido */}
              <div className="p-6 space-y-6">
                {editMode ? (
                  /* Vista de Edición */
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">ID de Línea</label>
                        <input
                          type="text"
                          value={selectedLinea.id}
                          disabled
                          className="w-full px-4 py-2 bg-slate-100 border border-slate-300 rounded-lg text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Nombre del Producto</label>
                        <input
                          type="text"
                          defaultValue={selectedLinea.detalle}
                          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Tasa de Interés (%)</label>
                        <input
                          type="text"
                          defaultValue={selectedLinea.tasa}
                          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Estado</label>
                        <select className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                          <option>Activo</option>
                          <option>Inactivo</option>
                          <option>En revisión</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Descripción</label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="Describe las características principales de esta línea de crédito..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Monto Mínimo</label>
                        <input
                          type="text"
                          defaultValue="$500.000"
                          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Monto Máximo</label>
                        <input
                          type="text"
                          defaultValue="$50.000.000"
                          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Plazo Máximo (meses)</label>
                        <input
                          type="number"
                          defaultValue="60"
                          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                ) : paramMode ? (
                  /* Vista de Parámetros */
                  <div className="space-y-6">
                    <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                      <h3 className="text-lg font-semibold text-purple-800 mb-4">Configuración de Parámetros</h3>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-purple-100">
                          <div>
                            <h4 className="font-medium text-slate-800">Requerir Garantía</h4>
                            <p className="text-sm text-slate-500">Exigir garantía para esta línea de crédito</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                          </label>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-purple-100">
                          <div>
                            <h4 className="font-medium text-slate-800">Seguro de Vida Obligatorio</h4>
                            <p className="text-sm text-slate-500">Requerir seguro de vida para todos los clientes</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                          </label>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-purple-100">
                          <div>
                            <h4 className="font-medium text-slate-800">Aprobación Automática</h4>
                            <p className="text-sm text-slate-500">Aprobar créditos automáticamente hasta cierto monto</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Tasa de Interés Base (%)</label>
                        <input
                          type="number"
                          step="0.01"
                          defaultValue="1.94"
                          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Monto Máximo Auto-aprobación</label>
                        <input
                          type="text"
                          defaultValue="$5.000.000"
                          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Documentos Requeridos</label>
                      <div className="space-y-2">
                        {['Cédula de Identidad', 'Comprobante de Ingresos', 'Certificado Laboral', 'Referencias Personales'].map((doc, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                            <input type="checkbox" defaultChecked className="w-4 h-4 text-purple-600 rounded" />
                            <span className="text-sm text-slate-700">{doc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Vista de Visualización (original) */
                  <>
                    {/* Información Principal */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="bg-slate-50 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <CreditCard size={16} className="text-blue-600" />
                            </div>
                            <span className="text-sm font-medium text-slate-500">Identificación</span>
                          </div>
                          <p className="text-xl font-bold text-slate-800">{selectedLinea.id}</p>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 bg-emerald-100 rounded-lg">
                              <FileText size={16} className="text-emerald-600" />
                            </div>
                            <span className="text-sm font-medium text-slate-500">Nombre del Producto</span>
                          </div>
                          <p className="text-lg font-semibold text-slate-800">{selectedLinea.detalle}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-slate-50 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 bg-amber-100 rounded-lg">
                              <Coins size={16} className="text-amber-600" />
                            </div>
                            <span className="text-sm font-medium text-slate-500">Tasa de Interés</span>
                          </div>
                          <p className="text-2xl font-bold text-slate-800">{selectedLinea.taza || selectedLinea.tasa}%</p>
                          <p className="text-sm text-slate-500">Mensual efectiva</p>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 bg-green-100 rounded-lg">
                              <Bell size={16} className="text-green-600" />
                            </div>
                            <span className="text-sm font-medium text-slate-500">Estado</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-lg font-semibold text-green-600">Activo</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Estadísticas Adicionales */}
                    <div className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-xl p-6 border border-blue-100">
                      <h3 className="text-lg font-semibold text-slate-800 mb-4">Información Adicional</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white rounded-lg p-4 text-center">
                          <p className="text-2xl font-bold text-blue-600 mb-1">$125.5M</p>
                          <p className="text-sm text-slate-500">Monto Total Disponible</p>
                        </div>
                        <div className="bg-white rounded-lg p-4 text-center">
                          <p className="text-2xl font-bold text-emerald-600 mb-1">847</p>
                          <p className="text-sm text-slate-500">Créditos Activos</p>
                        </div>
                        <div className="bg-white rounded-lg p-4 text-center">
                          <p className="text-2xl font-bold text-amber-600 mb-1">98.2%</p>
                          <p className="text-sm text-slate-500">Tasa de Aprobación</p>
                        </div>
                      </div>
                    </div>

                    {/* Características */}
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-3">Características del Producto</h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-slate-700">Plazo máximo: 60 meses</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-slate-700">Monto mínimo: $500.000</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-slate-700">Garantía requerida: Aval y Seguro de Vida</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="bg-slate-50 p-6 rounded-b-2xl border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">
                    Última actualización: {new Date().toLocaleDateString('es-CO')}
                  </div>
                  <div className="flex items-center gap-3">
                    {!editMode && !paramMode && (
                      <>
                        <button
                          onClick={() => handleEditar(selectedLinea)}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
                        >
                          <Edit size={16} className="inline mr-2" /> Editar
                        </button>
                        <button
                          onClick={() => handleParametros(selectedLinea)}
                          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
                        >
                          <Settings size={16} className="inline mr-2" /> Parámetros
                        </button>
                      </>
                    )}
                    {editMode && (
                      <>
                        <button
                          onClick={() => setEditMode(false)}
                          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-medium transition-colors"
                        >
                          Cancelar
                        </button>
                        <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors">
                          Guardar Cambios
                        </button>
                      </>
                    )}
                    {paramMode && (
                      <>
                        <button
                          onClick={() => setParamMode(false)}
                          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-medium transition-colors"
                        >
                          Cancelar
                        </button>
                        <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
                          Guardar Parámetros
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => setShowDetails(false)}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-medium transition-colors"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  const ConveniosView = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
      <TableToolbar total={mockConvenios.length} title="convenios" />
      <div className="overflow-x-auto min-h-[200px]">
        <table className="w-full text-left border-collapse min-w-max">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              {['Id', 'Razon Social', 'NIT', 'Telefono', 'Email', 'Direccion', 'Estado', 'Acciones'].map((h, i) => (
                <th key={i} className="py-3.5 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockConvenios.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-slate-700">{row.id}</td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800">{row.razon}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.nit}</td>
                <td className="py-3 px-4 text-sm text-slate-500">{row.tel}</td>
                <td className="py-3 px-4 text-sm text-slate-500">{row.email}</td>
                <td className="py-3 px-4 text-sm text-slate-600 max-w-[150px] truncate">{row.dir}</td>
                <td className="py-3 px-4 text-sm"><ActivoBadge /></td>
                <td className="py-3 px-4 text-sm text-right relative">
                  <ActionMenu items={[
                    { label: 'Visualizar', icon: Eye },
                    { label: 'Editar', icon: Edit }
                  ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const EstudiosView = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
      <TableToolbar total={mockEstudios.length} title="estudios" />
      <div className="overflow-x-auto min-h-[200px]">
        <table className="w-full text-left border-collapse min-w-max">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              {['Consecutivo', 'Cliente', 'Documento', 'Pagaduria', 'Monto', 'Inversión', 'Fecha', 'Condición', 'Acciones'].map((h, i) => (
                <th key={i} className="py-3.5 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockEstudios.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-slate-700">{row.id}</td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800 max-w-[150px] truncate" title={row.cliente}>{row.cliente}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.doc}</td>
                <td className="py-3 px-4 text-sm text-slate-500 text-xs">
                  <span className="bg-slate-100 px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider">{row.pagaduria}</span>
                </td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800">{row.monto}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.inversion}</td>
                <td className="py-3 px-4 text-sm text-slate-500">{row.fecha}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.condicion}</td>
                <td className="py-3 px-4 text-sm text-right relative">
                  <ActionMenu items={[
                    { label: 'Visualizar', icon: Eye },
                    { label: 'Editar Estudio', icon: Edit }
                  ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const LibranzasView = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Mostrando <strong className="text-slate-800">{mockLibranzas.length}</strong> de {mockLibranzas.length} registros en 1 páginas</span>
        </div>
        <div className="flex w-full sm:w-auto items-center gap-3">
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 rounded-lg text-sm font-medium transition-all">
            <Filter size={16} /> <span className="hidden sm:inline">Filtros</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-200 rounded-lg text-sm font-medium transition-all">
            <Search size={16} /> BÚSQUEDA POR CLIENTE
          </button>
        </div>
      </div>
      <div className="overflow-x-auto min-h-[250px]">
        <table className="w-full text-left border-collapse min-w-max">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              {['Consecutivo', 'Cliente', 'Documento', 'Pagaduría', 'Inversión', 'Cuota', 'Vendedor', 'Expedición', 'Acción'].map((header, i) => (
                <th key={i} className="py-3.5 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockLibranzas.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                <td className="py-3 px-4 text-sm font-medium text-slate-700">{row.id}</td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800">
                  <div className="max-w-[150px] truncate" title={row.cliente}>{row.cliente}</div>
                </td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.doc}</td>
                <td className="py-3 px-4 text-sm text-slate-500 text-xs">
                  <span className="bg-slate-100 px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider">{row.pagaduria}</span>
                </td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800">{row.inversion}</td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800">{row.cuota}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{row.vendedor}</td>
                <td className="py-3 px-4 text-sm text-slate-500">{row.expedicion}</td>
                <td className="py-3 px-4 text-sm text-right relative">
                  <ActionMenu items={[
                    { label: 'Visualizar', icon: Eye },
                    { label: 'Editar', icon: Edit }
                  ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-white">
        <div className="text-sm text-slate-500">
          <span>Mostrando 0 de 0 registros</span>
        </div>
        <div className="flex gap-1">
          <button className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-lg text-sm font-bold shadow-sm shadow-blue-200">1</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800 animate-in fade-in duration-300">
      {/* SIDEBAR */}
      <aside className="w-64 bg-blue-800 text-white flex flex-col shadow-xl z-20 flex-shrink-0 hidden lg:flex">
        <div className="h-16 flex items-center px-6 bg-blue-900/50 border-b border-blue-700/50">
          <div className="flex items-center gap-2">
            <img src="/Logo.png" alt="IGD Plus Logo" className="w-8 h-8 rounded-lg" />
            <span className="text-xl font-bold tracking-tight">IGD <span className="text-blue-300">Plus</span></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
          <button
            onClick={() => setActiveRoute('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeRoute === 'dashboard' ? 'bg-white text-blue-700 shadow-md' : 'text-blue-100 hover:bg-blue-700 hover:text-white'}`}
          >
            <LayoutDashboard size={18} className={activeRoute === 'dashboard' ? 'text-blue-600' : 'text-blue-300'} />
            Inicio
          </button>
          <div className="pt-4 pb-1">
            <button
              onClick={() => setIsConfigOpen(!isConfigOpen)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-all"
            >
              <div className="flex items-center gap-3"><div className="bg-white/20 p-1 rounded-md"><Settings size={16} /></div> Configuración </div>
              <ChevronDown size={16} className={`transition-transform duration-200 ${isConfigOpen ? 'rotate-180' : ''}`} />
            </button>
            {isConfigOpen && (
              <div className="mt-1 ml-4 pl-4 border-l border-blue-600/50 space-y-1">
                <button onClick={() => setActiveRoute('tipos-documento')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'tipos-documento' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <FileText size={16} /> Tipos de Documento
                </button>
                <button onClick={() => setActiveRoute('tipos-cuenta')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'tipos-cuenta' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <Users size={16} /> Tipos de Cuenta
                </button>
                <button onClick={() => setActiveRoute('bancos')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'bancos' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <CreditCard size={16} /> Bancos
                </button>
                <button onClick={() => setActiveRoute('cargos')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'cargos' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <Coins size={16} /> Cargos
                </button>
                <button onClick={() => setActiveRoute('tipos-credito')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'tipos-credito' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <FileSearch size={16} /> Tipos de Crédito
                </button>
                <button onClick={() => setActiveRoute('tipos-novedad')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'tipos-novedad' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <Bell size={16} /> Tipos de Novedad
                </button>
                <button onClick={() => setActiveRoute('nivel-riesgo')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'nivel-riesgo' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <HelpCircle size={16} /> Nivel de Riesgo
                </button>
                <button onClick={() => setActiveRoute('conceptos-cartera')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'conceptos-cartera' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <Eye size={16} /> Conceptos de Cartera
                </button>
              </div>
            )}
          </div>

          <div className="pt-4 pb-1">
            <button
              onClick={() => setIsCreditosOpen(!isCreditosOpen)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-all"
            >
              <div className="flex items-center gap-3"><div className="bg-white/20 p-1 rounded-md"><Coins size={16} /></div> Créditos </div>
              <ChevronDown size={16} className={`transition-transform duration-200 ${isCreditosOpen ? 'rotate-180' : ''}`} />
            </button>
            {isCreditosOpen && (
              <div className="mt-1 ml-4 pl-4 border-l border-blue-600/50 space-y-1">
                <button onClick={() => setActiveRoute('etapas')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'etapas' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <ListTree size={16} /> Gestión de etapas
                </button>
                <button onClick={() => setActiveRoute('clientes')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'clientes' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <Users size={16} /> Gestión de clientes
                </button>
                <button onClick={() => setActiveRoute('lineas')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'lineas' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <CreditCard size={16} /> Línea de crédito
                </button>
                <button onClick={() => setActiveRoute('convenios')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'convenios' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <HelpCircle size={16} /> Convenios
                </button>
                <button onClick={() => setActiveRoute('solicitudes')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'solicitudes' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <FileText size={16} /> Solicitudes de crédito
                </button>
                <button onClick={() => setActiveRoute('estudios')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'estudios' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <FileSearch size={16} /> Estudios de crédito
                </button>
                <button onClick={() => setActiveRoute('libranzas')} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeRoute === 'libranzas' ? 'bg-blue-600/50 text-white font-medium' : 'text-blue-200 hover:text-white hover:bg-blue-700/50'}`}>
                  <FileText size={16} /> Libranzas de crédito
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 bg-blue-900/40 border-t border-blue-700/50 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold shadow-inner">A</div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">Admin Usuario</p>
            <p className="text-xs text-blue-300 truncate">admin@igdplus.com</p>
          </div>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 flex-shrink-0">
          <div className="flex items-center text-sm">
            <span className="text-slate-400 hover:text-blue-600 cursor-pointer transition-colors">Inicio</span>
            <ChevronRight size={14} className="mx-2 text-slate-300" />
            {activeRoute !== 'dashboard' && (
              <>
                {(activeRoute.startsWith('tipos') || activeRoute.startsWith('bancos') || activeRoute.startsWith('cargos') || activeRoute.startsWith('nivel') || activeRoute.startsWith('conceptos')) ? (
                  <>
                    <span className="text-slate-400">Configuración</span>
                    <ChevronRight size={14} className="mx-2 text-slate-300" />
                    <span className="font-medium text-slate-700 capitalize">
                      {activeRoute === 'tipos-documento' && 'Tipos de Documento'}
                      {activeRoute === 'tipos-cuenta' && 'Tipos de Cuenta'}
                      {activeRoute === 'bancos' && 'Bancos'}
                      {activeRoute === 'cargos' && 'Cargos'}
                      {activeRoute === 'tipos-credito' && 'Tipos de Crédito'}
                      {activeRoute === 'tipos-novedad' && 'Tipos de Novedad'}
                      {activeRoute === 'nivel-riesgo' && 'Nivel de Riesgo'}
                      {activeRoute === 'conceptos-cartera' && 'Conceptos de Cartera'}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-slate-400">Créditos</span>
                    <ChevronRight size={14} className="mx-2 text-slate-300" />
                    <span className="font-medium text-slate-700 capitalize">
                      {activeRoute === 'etapas' && 'Gestión de Etapas'}
                      {activeRoute === 'solicitudes' && 'Solicitudes de Crédito'}
                      {activeRoute === 'clientes' && 'Gestión de Clientes'}
                      {activeRoute === 'lineas' && 'Líneas de Crédito'}
                      {activeRoute === 'convenios' && 'Convenios'}
                      {activeRoute === 'estudios' && 'Estudio de Créditos'}
                      {activeRoute === 'libranzas' && 'Libranzas de Créditos'}
                    </span>
                  </>
                )}
              </>
            )}
          </div>

          <div className="flex items-center gap-4 relative">
            <button className="relative p-2 text-slate-400 hover:text-blue-600 transition-colors rounded-full hover:bg-slate-50">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>

            {/* MENÚ MI PERFIL (Con opción de Cerrar Sesión) */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                onBlur={() => setTimeout(() => setIsProfileOpen(false), 200)}
                className="flex items-center gap-2 p-1 pr-2 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <User size={16} />
                </div>
                <span className="text-sm font-medium text-slate-700 hidden sm:block">Mi Perfil</span>
                <ChevronDown size={14} className="text-slate-400" />
              </button>

              {/* Dropdown de Mi Perfil */}
              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] border border-slate-100 z-50 py-1.5 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-4 py-2 border-b border-slate-50 mb-1">
                    <p className="text-sm font-bold text-slate-800">Admin Usuario</p>
                    <p className="text-xs text-slate-500">admin@igdplus.com</p>
                  </div>
                  <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-700 flex items-center gap-3 transition-colors">
                    <Settings size={16} className="text-slate-400" />
                    Ajustes de cuenta
                  </button>
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-3 transition-colors border-t border-slate-50 mt-1"
                  >
                    <LogOut size={16} className="text-rose-500" />
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6 md:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              {activeRoute === 'dashboard' && 'Dashboard Principal'}
              {activeRoute === 'etapas' && 'Etapas del Proceso'}
              {activeRoute === 'solicitudes' && 'Solicitudes de Crédito'}
              {activeRoute === 'clientes' && 'Gestión de Clientes'}
              {activeRoute === 'lineas' && 'Líneas de Crédito'}
              {activeRoute === 'convenios' && 'Convenios'}
              {activeRoute === 'estudios' && 'Estudio de Créditos'}
              {activeRoute === 'libranzas' && 'Libranzas de Créditos'}
              {activeRoute === 'tipos-documento' && 'Tipos de Documento'}
              {activeRoute === 'tipos-cuenta' && 'Tipos de Cuenta'}
              {activeRoute === 'bancos' && 'Bancos'}
              {activeRoute === 'cargos' && 'Cargos'}
              {activeRoute === 'tipos-credito' && 'Tipos de Crédito'}
              {activeRoute === 'tipos-novedad' && 'Tipos de Novedad'}
              {activeRoute === 'nivel-riesgo' && 'Nivel de Riesgo'}
              {activeRoute === 'conceptos-cartera' && 'Conceptos de Cartera'}
            </h1>
            {activeRoute === 'solicitudes' && (
              <button className="hidden md:flex text-sm text-blue-600 hover:text-blue-700 font-medium items-center gap-1">
                Exportar a Excel <ArrowRight size={16} />
              </button>
            )}
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            {activeRoute === 'dashboard' && <DashboardView />}
            {activeRoute === 'etapas' && <EtapasView />}
            {activeRoute === 'solicitudes' && <SolicitudesView />}
            {activeRoute === 'clientes' && <ClientesView />}
            {activeRoute === 'lineas' && <LineasView />}
            {activeRoute === 'convenios' && <ConveniosView />}
            {activeRoute === 'estudios' && <EstudiosView />}
            {activeRoute === 'libranzas' && <LibranzasView />}
            {activeRoute === 'tipos-documento' && <TiposDocumentoView />}
            {activeRoute === 'tipos-cuenta' && <TiposCuentaView />}
            {activeRoute === 'bancos' && <BancosView />}
            {activeRoute === 'cargos' && <CargosView />}
            {activeRoute === 'tipos-credito' && <TiposCreditoView />}
            {activeRoute === 'tipos-novedad' && <TiposNovedadView />}
            {activeRoute === 'nivel-riesgo' && <NivelRiesgoView />}
            {activeRoute === 'conceptos-cartera' && <ConceptosCarteraView />}
          </div>
        </div>
      </main>
    </div>
  );
};

// --- COMPONENTE ROOT (Controla el estado de la sesión) ---
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <>
      {!isAuthenticated ? (
        <LoginView onLogin={() => setIsAuthenticated(true)} />
      ) : (
        <MainAppView onLogout={() => setIsAuthenticated(false)} />
      )}
    </>
  );
}
