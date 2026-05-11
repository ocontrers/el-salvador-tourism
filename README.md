# 🌋 El Salvador — Tierra de Fuego y Mar

Página web turística responsiva sobre El Salvador, desarrollada como ejercicio de **Flexbox, CSS Grid, transiciones y JavaScript interactivo**.

## 🔗 Demo en vivo
> Publicar en GitHub Pages y añadir el link aquí.

---

## 📁 Estructura del Proyecto

```
el-salvador-tourism/
├── index.html     ← Estructura HTML semántica
├── styles.css     ← Estilos (Flexbox, Grid, transiciones, responsive)
├── script.js      ← Interactividad JavaScript
└── README.md
```

---

## ✅ Criterios Cumplidos

### Layout Requerido

| Sección | Layout | Implementación |
|---------|--------|---------------|
| Navbar / Header | **Flexbox** | `justify-content: space-between` — logo izq, nav der |
| Hero / Banner | **Flexbox** | contenido centrado con título, subtítulo y botones |
| Galería | **CSS Grid** | `repeat(auto-fit, minmax(280px, 1fr))` — 9 tarjetas |
| Información | **Flexbox** + Grid | columnas con `flex-wrap` para móvil |
| Footer | **Flexbox** | `justify-content: space-between`, `flex-wrap` en móvil |

### Responsividad

| Dispositivo | Breakpoint | Comportamiento |
|------------|------------|---------------|
| Móvil | `max-width: 600px` | Navbar colapsa en hamburger, galería en **1 columna** |
| Tablet | `max-width: 900px` | Galería en **2 columnas** |
| Escritorio | `min-width: 901px` | Galería en **3+ columnas**, layout completo |

### Transiciones y Efectos (CSS)
- ✅ Tarjetas con `transform: translateY(-8px) scale(1.01)` al hover
- ✅ Imagen de tarjeta con `transform: scale(1.06)` al hover
- ✅ Info-cards con elevación y borde de color
- ✅ Links del nav con línea deslizante animada
- ✅ Botones con shadow dorada al hover

### Elemento Interactivo con JavaScript
- ✅ **Filtro de galería**: botones que filtran tarjetas por categoría (playa, naturaleza, cultura, aventura)
- ✅ **Menú hamburguesa**: apertura/cierre del nav en móvil
- ✅ **Navbar scroll**: fondo con blur al hacer scroll
- ✅ **Contadores animados**: números que crecen con easing cúbico usando `IntersectionObserver`
- ✅ **Reveal on scroll**: tarjetas aparecen con animación al entrar en viewport
- ✅ **Scroll spy**: resalta enlace de nav activo según sección visible

---

## 🚀 Publicar en GitHub Pages

1. Crear repositorio público en GitHub
2. Subir los 3 archivos: `index.html`, `styles.css`, `script.js`
3. Ir a **Settings → Pages**
4. Source: **Deploy from a branch → main → / (root)**
5. Guardar — el sitio estará en `https://tu-usuario.github.io/nombre-repo/`

---

## 🛠️ Tecnologías

- **HTML5** semántico
- **CSS3** — Flexbox, CSS Grid, Custom Properties, Transiciones
- **JavaScript** vanilla — IntersectionObserver, DOM manipulation, animaciones
- **Google Fonts** — Playfair Display + Outfit
- **Unsplash** — imágenes de referencia

---

## 📸 Secciones

1. **Navbar** — Logo + navegación responsiva con hamburger
2. **Hero** — Volcán estilizado, título principal y llamada a la acción
3. **Galería de Destinos** — 9 tarjetas filtrables (El Tunco, Suchitoto, Volcán Santa Ana, El Imposible, Joya de Cerén, El Cuco, Lago Coatepeque, Ruta de Las Flores, San Salvador)
4. **Datos del País** — 6 tarjetas informativas
5. **Estadísticas** — Contadores animados con JavaScript
6. **CTA** — Sección de llamada a la acción
7. **Footer** — Links y redes sociales
