# IGD Plus - Panel de Administración

Panel de administración moderno construido con React y Tailwind CSS para la gestión de créditos y clientes.

## Características

- **Login moderno** con diseño split-screen
- **Dashboard principal** con métricas y estadísticas
- **Gestión de créditos** con múltiples vistas:
  - Gestión de etapas
  - Solicitudes de crédito
  - Gestión de clientes
  - Líneas de crédito
  - Convenios
  - Estudios de crédito
- **Diseño responsive** con Tailwind CSS
- **Iconos modernos** con Lucide React
- **Datos mock** para demostración

## Requisitos

- Node.js 14 o superior
- npm o yarn

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor de desarrollo:
```bash
npm start
```

3. Abrir [http://localhost:3000](http://localhost:3000) en tu navegador

## Estructura del Proyecto

```
src/
  App.js          # Componente principal con toda la aplicación
  index.js        # Punto de entrada de React
  index.css       # Estilos globales y Tailwind CSS
public/
  index.html      # Plantilla HTML con Tailwind CDN
```

## Uso

La aplicación incluye datos de prueba (mock data) para demostrar todas las funcionalidades. Puedes navegar entre las diferentes secciones usando el menú lateral.

### Para iniciar sesión

El login es simulado - cualquier usuario y contraseña funcionará para demostrar la interfaz.

## Tecnologías

- **React 18** - Framework de JavaScript
- **Tailwind CSS** - Framework de CSS utilitario
- **Lucide React** - Biblioteca de iconos
- **React Scripts** - Herramientas de desarrollo

## Construcción para Producción

```bash
npm run build
```

Esto creará una versión optimizada en la carpeta `build/`.
