# CHUBBYMOVIELOVERS 🎬 - TRABAJO PRÁCTICO N°4

**Materia:** Taller de Lenguajes de Programación III (React Native)  
**Docente a cargo:** Rolón Lautaro Emanuel  
**Docente auxiliar:** Mereles Juliana Aracelli  
**Alumno:** Martinez Javier Nicolás  

¡Bienvenido a **CHUBBYMOVIELOVERS**! Una plataforma full-stack diseñada para los amantes del cine y las series. En esta actualización correspondiente al **Trabajo Práctico N°4**, nos hemos enfocado en la **Optimización de Rendimiento** utilizando las herramientas avanzadas de React para evitar re-renders innecesarios y mejorar la experiencia de usuario.

---

## ⚡ Implementación del Trabajo Práctico N°4: Optimización

En esta etapa, se aplicó el "Combo Quirúrgico" de optimización de React para garantizar que la aplicación funcione de manera fluida, incluso con listas extensas de películas.

### 1. React.memo (`/frontend-apifull/src/components/MovieCard.jsx`)
- **Propósito**: Memorizar el componente entero.
- **Implementación**: Se envolvió el componente `MovieCard` en `React.memo`. Ahora, las tarjetas de las películas solo se vuelven a pintar si sus `props` (datos de la película o funciones) cambian realmente, ignorando re-renders del padre que no le afecten.

### 2. useCallback (`Home.jsx` y `MyList.jsx`)
- **Propósito**: Mantener referencias de funciones estables.
- **Implementación**: Se envolvieron funciones críticas como `handleSaveClick`, `handleReviewClick`, `handleDeleteMovie` y `handleEditMovie` con el hook `useCallback`.
- **Beneficio**: Esto evita que se creen nuevas funciones en cada renderizado del componente padre, lo cual es vital para que `React.memo` en los componentes hijos funcione correctamente.

### 3. useMemo (`Home.jsx` y `MyList.jsx`)
- **Propósito**: Memorizar valores calculados y listas renderizadas.
- **Implementación**:
  - Se memorizó la lista de componentes renderizados (`renderedMovies` y `renderedCategories`) mediante `useMemo`.
  - **Beneficio**: Al abrir un modal o cambiar un estado que no afecta a la lista de datos, React recupera la lista del caché en lugar de volver a ejecutar el `.map()` sobre todo el arreglo de películas, ahorrando ciclos de CPU.

---

## 🚀 Repaso del Trabajo Práctico N°3: Gestión de Estado

Se mantiene la arquitectura robusta implementada anteriormente:

### Context API y useReducer (`/frontend-apifull/src/context/MovieContext.jsx`)
1. **Contexto Global**: Uso de `MovieContext` para eliminar el "prop drilling".
2. **Centralización**: `movieReducer` maneja de forma predecible las acciones de la app.
3. **Acciones**:
   - **Agregar**: `ADD_MOVIE` para guardar en categorías.
   - **Editar**: `EDIT_MOVIE` para modificar reseñas personales.
   - **Eliminar**: `DELETE_MOVIE` para quitar películas de la lista.

---

## 🛠️ Tecnologías y Dependencias

### Frontend (`/frontend-apifull`)
- **React 19 (Vite)**: Core optimizado con Hooks Avanzados (`memo`, `useMemo`, `useCallback`).
- **Tailwind CSS**: Diseño premium y responsivo.
- **Context API & useReducer**: Gestión de estado global.
- **React Router Dom**: Navegación SPA.
- **Lucide React**: Iconografía moderna.

### Backend (`/backend-apifull`)
- **Node.js & Express**: Servidor API REST.
- **Sequelize (ORM)** & **MySQL**: Persistencia de datos.
- **JWT**: Autenticación y seguridad.

---

## 🔌 Requisitos Previos

- **Node.js** (v18 o superior)
- **MySQL Server** activo.
- Base de datos `api_peliculas` creada.

---

## ⚙️ Configuración e Instalación

### 1. Clonar el Proyecto
```bash
git clone <url-del-repositorio>
cd tp-4-optimizacion
```

### 2. Configuración del Backend
```bash
cd backend-apifull
npm install
# Configurar .env basándose en .env.example
```

### 3. Configuración del Frontend
```bash
cd ../frontend-apifull
npm install
# Configurar .env basándose en .env.example
```

---

## 🏁 Cómo Levantar el Proyecto

1. **Backend**: `npm run dev` (dentro de `backend-apifull`)
2. **Frontend**: `npm run dev` (dentro de `frontend-apifull`)
3. Acceso: `http://localhost:5173`
