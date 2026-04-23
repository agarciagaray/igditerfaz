# Guía de Integración de Mockup a Proyecto Existente

## Paso 1: Configuración del Entorno

### Instalar Dependencias
```bash
npm install tailwindcss lucide-react @headlessui/react
npm install -D @tailwindcss/forms @tailwindcss/typography
```

### Configurar Tailwind CSS
```js
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
        },
        emerald: {
          50: '#ecfdf5',
          600: '#059669',
          700: '#047857',
        },
        purple: {
          50: '#faf5ff',
          600: '#9333ea',
          700: '#7c3aed',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in-from-bottom': 'slideInFromBottom 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInFromBottom: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
```

## Paso 2: Componentes Base

### Botón Principal
```jsx
// components/ui/Button.jsx
import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon: Icon,
  onClick,
  className = '',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center gap-2 font-medium rounded-lg transition-all duration-200';
  
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    emerald: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    purple: 'bg-purple-600 hover:bg-purple-700 text-white',
    outline: 'border border-slate-300 bg-white hover:bg-slate-50 text-slate-700',
    ghost: 'bg-slate-100 hover:bg-slate-200 text-slate-700'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
};

export default Button;
```

### Tarjeta
```jsx
// components/ui/Card.jsx
import React from 'react';

const Card = ({ 
  children, 
  className = '',
  hover = false,
  ...props 
}) => {
  const baseClasses = 'bg-white rounded-2xl shadow-sm border border-slate-100';
  const hoverClasses = hover ? 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1' : '';
  
  return (
    <div 
      className={`${baseClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
```

### Modal
```jsx
// components/ui/Modal.jsx
import React from 'react';
import { X } from 'lucide-react';

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  description,
  children,
  size = 'md',
  headerColor = 'blue'
}) => {
  if (!isOpen) return null;

  const headerColors = {
    blue: 'bg-gradient-to-r from-blue-600 to-blue-700',
    emerald: 'bg-gradient-to-r from-emerald-600 to-emerald-700',
    purple: 'bg-gradient-to-r from-purple-600 to-purple-700'
  };

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl'
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className={`bg-white rounded-2xl shadow-2xl w-full ${sizes[size]} max-h-[90vh] overflow-y-auto animate-in fade-in slide-in-from-bottom-4 duration-300`}>
        {/* Header */}
        <div className={`${headerColors[headerColor]} p-6 rounded-t-2xl text-white`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">{title}</h2>
              {description && <p className="text-blue-100">{description}</p>}
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
```

## Paso 3: Integración Gradual

### 1. Reemplazar Componentes Existentes
- Identificar componentes similares en tu proyecto
- Reemplazar uno por uno
- Mantener la misma funcionalidad

### 2. Actualizar Estilos Globales
```css
/* src/styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

@layer components {
  .btn-primary {
    @apply bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors;
  }
}
```

### 3. Migrar Páginas
```jsx
// Ejemplo: Migrar página de lista
import React, { useState } from 'react';
import { Search, Plus, Edit, Eye, Trash2 } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const ListaPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const data = [
    { id: 1, nombre: 'Elemento 1', estado: 'Activo' },
    { id: 2, nombre: 'Elemento 2', estado: 'Inactivo' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Título de Página</h1>
          <p className="text-slate-600">Descripción de la página</p>
        </div>

        {/* Filtros y Acciones */}
        <Card className="mb-6 p-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Buscar..."
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button variant="primary" icon={Plus}>
              Nuevo Elemento
            </Button>
          </div>
        </Card>

        {/* Tabla */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Nombre</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Estado</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm">{item.id}</td>
                    <td className="py-3 px-4 text-sm font-medium">{item.nombre}</td>
                    <td className="py-3 px-4 text-sm">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        item.estado === 'Activo' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {item.estado}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" icon={Eye}>
                          Ver
                        </Button>
                        <Button variant="ghost" size="sm" icon={Edit}>
                          Editar
                        </Button>
                        <Button variant="ghost" size="sm" icon={Trash2}>
                          Eliminar
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Detalles del Elemento"
        description="Información completa del elemento seleccionado"
      >
        {/* Contenido del modal */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
            <input
              type="text"
              defaultValue={selectedItem?.nombre}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Estado</label>
            <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Activo</option>
              <option>Inactivo</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ListaPage;
```

## Paso 4: Buenas Prácticas

### 1. Sistema de Diseño
- Definir tokens de diseño
- Crear componentes reutilizables
- Mantener consistencia visual

### 2. Accesibilidad
- Usar etiquetas semánticas
- Atributos ARIA
- Navegación por teclado

### 3. Responsive Design
- Mobile-first approach
- Breakpoints consistentes
- Testing en diferentes dispositivos

### 4. Performance
- Lazy loading de componentes
- Optimización de imágenes
- Minificación de CSS

## Paso 5: Testing y Despliegue

### 1. Testing Visual
- Screenshots automáticos
- Testing cross-browser
- Testing en diferentes resoluciones

### 2. Integración Continua
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Deploy
        run: npm run deploy
```

## Herramientas Recomendadas

### 1. Design Systems
- Storybook para documentación de componentes
- Chromatic para testing visual
- Figma para diseño colaborativo

### 2. Desarrollo
- VS Code con extensiones de Tailwind
- React Developer Tools
- Tailwind CSS IntelliSense

### 3. Productividad
- Fragmentos de código (snippets)
- Plantillas de componentes
- Scripts de automatización

Este proceso te permitirá integrar el mockup de manera estructurada y mantenible.
