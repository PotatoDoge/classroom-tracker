# Guía de Estructura de Código en React 🚀

Esta guía contiene la estructura estándar y las mejores prácticas que utilizaremos en el curso para mantener nuestros proyectos limpios, organizados y fáciles de mantener.

---

## 1. Estructura de Carpetas Recomendada

Todo nuestro código fuente vivirá dentro de la carpeta `src/`. Organizaremos los archivos de la siguiente manera:

```
src/
├── assets/          # Archivos estáticos: imágenes, fuentes, logos, SVGs globales.
├── components/      # Componentes reutilizables de UI (Botones, Tarjetas, Inputs).
│   ├── Button/
│   │   ├── Button.tsx
│   │   └── Button.css
│   └── Card/
│       ├── Card.tsx
│       └── Card.css
├── context/         # Estado global de la aplicación (ej. Autenticación, Tema Oscuro).
├── hooks/           # Custom Hooks (para separar la lógica y funciones del diseño).
├── layouts/         # Estructuras de página comunes (ej. Barra lateral + Contenedor).
├── pages/           # Pantallas completas de la app (ej. Home, Login, Dashboard).
├── services/        # Archivos encargados de conectar con APIs externas (Fetch / Axios).
├── utils/           # Funciones de ayuda generales (formatear fechas, validar textos).
├── App.tsx          # Componente raíz y organizador de rutas.
└── main.tsx         # Punto de entrada de la aplicación.
```

---

## 2. Reglas de Oro para el Desarrollo

### 📂 Separar Componentes de Páginas
* Páginas (`pages/`): Representan una pantalla completa. Controlan la lógica principal y "orquestan" los elementos.
* Componentes (`components/`): Son piezas visuales reutilizables e independientes. Reciben datos mediante `props` y los muestran.

### 📄 Un Componente por Archivo
Cada componente debe estar en su propio archivo independiente. Si el componente requiere estilos específicos, guarda tanto el archivo `.tsx` como el `.css` dentro de una misma carpeta dedicada dentro de `components/`.

### 🧠 Mantener la Vista Limpia
Un componente visual no debería tener cientos de líneas de lógica matemática o peticiones de datos. Si notas que un componente crece demasiado, extrae la lógica a un Custom Hook (`hooks/`) para mantener el archivo visual corto y legible.

### 🎨 Estilos Co-localizados
Evita usar un único archivo CSS de miles de líneas para todo el proyecto. Cada componente debe manejar sus propios estilos, ya sea usando CSS Modules (`Componente.module.css`) o clases utilitarias como Tailwind CSS.

---

## 3. Ejemplo Visual de Flujo
```
## 3. Ejemplo Visual de Flujo

[ Página: Dashboard.jsx ] (Gestiona datos y rutas)
          │
          ├──► [ Componente: Sidebar.jsx ] (Navegación visual)
          └──► [ Componente: Card.jsx ] (Muestra información en bloque)
                    │
                    └──► [ Componente: Button.jsx ] (Botón genérico)
```

---

## 4. Estructura Estándar de una Clase/Componente (.jsx)

Para mantener la consistencia en el código, cada archivo de componente que creemos debe seguir rigurosamente este orden de arriba hacia abajo:

```javascript
// 1. IMPORTACIONES (Primero librerías externas, luego componentes locales y estilos)
import React, { useState } from 'react';
import ComponenteHijo from '../../components/ComponenteHijo/ComponenteHijo';
import './MiComponente.css';

// 2. CONSTANTES O LOGICA SUTÍL FUERA DEL COMPONENTE (Opcional)
// Se coloca aquí solo si no depende del estado de React
const TEXTO_POR_DEFECTO = "Hola Alumnos";

// 2A- Tipos e interfaces
interface MiComponenteProps {
  propiedad1: string;
  propiedad2: number;
}

// 3. DECLARACIÓN DEL COMPONENTE (Exportación por defecto)
export default function MiComponente({ propiedad1, propiedad2 }) {
  
  // 3A. ESTADOS (useState)
  const [contador, setContador] = useState(0);

  // 3B. EFECTOS (useEffect - Si aplica)
  // Aquí se manejan eventos o llamados a APIs al cargar el componente

  // 3C. FUNCIONES DE MANEJO DE EVENTOS (Handlers)
  const handleIncrementar = () => {
    setContador(contador + 1);
  };

  // 4. RENDERIZADO (El código HTML/JSX que se muestra en pantalla)
  return (
    <div className="mi-componente-contenedor">
      <h2>{TEXTO_POR_DEFECTO}</h2>
      <p>Clicks actuales: {contador}</p>
      
      {/* Botón que dispara el Handler */}
      <button onClick={handleIncrementar}>
        Incrementar
      </button>

      {/* Componente secundario reutilizado */}
      <ComponenteHijo dato={propiedad1} />
    </div>
  );
}