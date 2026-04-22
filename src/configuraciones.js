// --- COMPONENTES DE CONFIGURACIÓN ---

import React from 'react';
import { Search, Plus, Edit, Trash2 } from 'lucide-react';

// Componente para tablas de configuración genérico
const ConfiguracionTable = ({ data, columns, title, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Mostrando <strong className="text-slate-800">{data.length}</strong> de {data.length} registros</span>
        </div>
        <div className="flex w-full sm:w-auto items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text" placeholder="Buscar..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm shadow-emerald-200 rounded-lg text-sm font-medium transition-all">
            <Plus size={16} /> <span className="hidden sm:inline">Nuevo</span>
          </button>
        </div>
      </div>
      <div className="overflow-x-auto min-h-[300px]">
        <table className="w-full text-left border-collapse min-w-max">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              {columns.map((col, i) => (
                <th key={i} className="py-3.5 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="py-3 px-4 text-sm text-slate-600">
                    {colIdx === columns.length - 1 ? (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onEdit && onEdit(row)}
                          className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => onDelete && onDelete(row)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="max-w-[150px] truncate" title={row[col.toLowerCase()]}>{row[col.toLowerCase()]}</div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-white">
        <button className="px-3 py-1.5 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">Anterior</button>
        <div className="flex gap-1">
          <button className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-lg text-sm font-bold shadow-sm shadow-blue-200">1</button>
        </div>
        <button className="px-3 py-1.5 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">Siguiente</button>
      </div>
    </div>
  );
};

// Vista Tipos de Documento
export const TiposDocumentoView = () => {
  const columns = ['ID', 'Nombre', 'Acciones'];
  const data = [
    { id: '1', nombre: 'Cédula de Ciudadanía', tipo: 'Nacional' },
    { id: '2', nombre: 'Cédula de Extranjería', tipo: 'Extranjero' },
    { id: '3', nombre: 'Tarjeta de Identidad', tipo: 'Temporal' },
    { id: '4', nombre: 'Pasaporte', tipo: 'Internacional' },
    { id: '5', nombre: 'NIT', tipo: 'Jurídico' }
  ];

  const handleEdit = (item) => {
    console.log('Editar:', item);
  };

  const handleDelete = (item) => {
    console.log('Eliminar:', item);
  };

  return <ConfiguracionTable data={data} columns={columns} title="Tipos de Documento" onEdit={handleEdit} onDelete={handleDelete} />;
};

// Vista Tipos de Cuenta
export const TiposCuentaView = () => {
  const columns = ['ID', 'Nombre', 'Acciones'];
  const data = [
    { id: '1', nombre: 'Cuenta de Ahorros', tipo: 'Personal' },
    { id: '2', nombre: 'Cuenta Corriente', tipo: 'Personal' },
    { id: '3', nombre: 'Cuenta de Nómina', tipo: 'Empresarial' },
    { id: '4', nombre: 'Cuenta de Ahorro Programado', tipo: 'Inversión' }
  ];

  const handleEdit = (item) => {
    console.log('Editar:', item);
  };

  const handleDelete = (item) => {
    console.log('Eliminar:', item);
  };

  return <ConfiguracionTable data={data} columns={columns} title="Tipos de Cuenta" onEdit={handleEdit} onDelete={handleDelete} />;
};

// Vista Bancos
export const BancosView = () => {
  const columns = ['ID', 'Nombre', 'Código', 'Acciones'];
  const data = [
    { id: '1', nombre: 'Bancolombia', codigo: '0001' },
    { id: '2', nombre: 'Davivienda', codigo: '0002' },
    { id: '3', nombre: 'BBVA', codigo: '0003' },
    { id: '4', nombre: 'Banco de Bogotá', codigo: '0004' },
    { id: '5', nombre: 'Banco Popular', codigo: '0005' }
  ];

  const handleEdit = (item) => {
    console.log('Editar:', item);
  };

  const handleDelete = (item) => {
    console.log('Eliminar:', item);
  };

  return <ConfiguracionTable data={data} columns={columns} title="Bancos" onEdit={handleEdit} onDelete={handleDelete} />;
};

// Vista Cargos
export const CargosView = () => {
  const columns = ['ID', 'Nombre', 'Acciones'];
  const data = [
    { id: '1', nombre: 'Interés Corriente', tipo: 'Financiero' },
    { id: '2', nombre: 'Cuota de Manejo', tipo: 'Administrativo' },
    { id: '3', nombre: 'Seguro', tipo: 'Protección' },
    { id: '4', nombre: 'Comisión por Transacción', tipo: 'Operativo' }
  ];

  const handleEdit = (item) => {
    console.log('Editar:', item);
  };

  const handleDelete = (item) => {
    console.log('Eliminar:', item);
  };

  return <ConfiguracionTable data={data} columns={columns} title="Cargos" onEdit={handleEdit} onDelete={handleDelete} />;
};

// Vista Tipos de Crédito
export const TiposCreditoView = () => {
  const columns = ['ID', 'Nombre', 'Acciones'];
  const data = [
    { id: '1', nombre: 'Crédito de Consumo', tipo: 'Personal' },
    { id: '2', nombre: 'Crédito Hipotecario', tipo: 'Vivienda' },
    { id: '3', nombre: 'Crédito Automotriz', tipo: 'Vehículo' },
    { id: '4', nombre: 'Tarjeta de Crédito', tipo: 'Revolvente' }
  ];

  const handleEdit = (item) => {
    console.log('Editar:', item);
  };

  const handleDelete = (item) => {
    console.log('Eliminar:', item);
  };

  return <ConfiguracionTable data={data} columns={columns} title="Tipos de Crédito" onEdit={handleEdit} onDelete={handleDelete} />;
};

// Vista Tipos de Novedad
export const TiposNovedadView = () => {
  const columns = ['ID', 'Nombre', 'Acciones'];
  const data = [
    { id: '1', nombre: 'Novedad Normal', tipo: 'Regular' },
    { id: '2', nombre: 'Novedad Especial', tipo: 'Excepcional' },
    { id: '3', nombre: 'Novedad Temporal', tipo: 'Transitorio' },
    { id: '4', nombre: 'Novedad Permanente', tipo: 'Definitivo' }
  ];

  const handleEdit = (item) => {
    console.log('Editar:', item);
  };

  const handleDelete = (item) => {
    console.log('Eliminar:', item);
  };

  return <ConfiguracionTable data={data} columns={columns} title="Tipos de Novedad" onEdit={handleEdit} onDelete={handleDelete} />;
};

// Vista Nivel de Riesgo
export const NivelRiesgoView = () => {
  const columns = ['ID', 'Nombre', 'Acciones'];
  const data = [
    { id: '1', nombre: 'Bajo', descripcion: 'Cliente con excelente historial crediticio' },
    { id: '2', nombre: 'Medio', descripcion: 'Cliente con historial crediticio moderado' },
    { id: '3', nombre: 'Alto', descripcion: 'Cliente con historial crediticio deficiente' },
    { id: '4', nombre: 'Muy Alto', descripcion: 'Cliente con alto riesgo de morosidad' }
  ];

  const handleEdit = (item) => {
    console.log('Editar:', item);
  };

  const handleDelete = (item) => {
    console.log('Eliminar:', item);
  };

  return <ConfiguracionTable data={data} columns={columns} title="Nivel de Riesgo" onEdit={handleEdit} onDelete={handleDelete} />;
};

// Vista Conceptos de Cartera
export const ConceptosCarteraView = () => {
  const columns = ['ID', 'Concepto', 'Tipo', 'Naturaleza', 'Acciones'];
  const data = [
    { id: '1', concepto: 'Interés Corriente', tipo: 'Activo', naturaleza: 'Débito' },
    { id: '2', concepto: 'Capital Principal', tipo: 'Activo', naturaleza: 'Crédito' },
    { id: '3', concepto: 'Mora por Pago', tipo: 'Pasivo', naturaleza: 'Crédito' },
    { id: '4', concepto: 'Comisiones Bancarias', tipo: 'Pasivo', naturaleza: 'Débito' }
  ];

  const handleEdit = (item) => {
    console.log('Editar:', item);
  };

  const handleDelete = (item) => {
    console.log('Eliminar:', item);
  };

  return <ConfiguracionTable data={data} columns={columns} title="Conceptos de Cartera" onEdit={handleEdit} onDelete={handleDelete} />;
};
