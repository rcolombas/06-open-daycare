# SPEC 01 — Feed como home estático

> **Estado:** Implementado
> **Depende de:** Ninguno
> **Fecha:** 2026-12-30
> **Objetivo:** Renderizar el feed de OpenDayCare como home estático, fiel al prototipo `references/pantallas/feed.dc.html`, sin autenticación ni base de datos.

## Alcance

**In:**

- Ruta `/` en `app/page.tsx` como server component estático con el feed del prototipo.
- Layout de escritorio fiel a la referencia: sidebar sticky de 248px y área principal con scroll propio y ancho máximo de 760px.
- Sidebar con marca "OpenDayCare / Sala Soles", botón "Nueva publicación", navegación con "Feed" activo y bloque de usuario "Caro Giménez / Maestra · Soles" con logout.
- Cabecera "GUARDERÍA · SALA SOLES", "Buenas, Caro" y subtítulo "12 niños · martes 17 jun".
- Compositor "Compartí un momento…" y separador "PUBLICADO HOY".
- Tres publicaciones estáticas: logro, actividad con hueco de foto y anuncio general, con su copy, badges, contadores y "Editar".
- Fuentes `Fredoka` y `Nunito` cargadas con `next/font/google` en `app/layout.tsx`.
- Estilos base en `app/globals.css`: fondo `#F6ECDF`, texto `#3F362E`, tipografía, antialiasing y scrollbar del prototipo.
- Componentes reutilizables en `components/sidebar.tsx`, `components/post-card.tsx` y `components/icons.tsx`.
- Todos los enlaces del prototipo como placeholders con `href="#"`.

**Fuera de alcance (para futuros specs):**

- Autenticación, sesiones y logout real.
- Base de datos, persistencia o API routes.
- Navegación real a `crear-publicacion`, `ninos`, `avisos`, `mi-cuenta`, `detalle-publicacion`, `foto`, `login` o `index`.
- Interacciones de like, comentario, edición, creación de publicaciones o cierre de sesión.
- Diseño responsive o adaptación móvil.
- Resto de pantallas de `references/pantallas/`.
- Cambios en los archivos de referencia.

## Modelo de datos

Los datos son estáticos y viven como constante `POSTS` en `app/page.tsx`. El tipo `Post` se define en `components/post-card.tsx`:

```ts
export type Post = {
  id: string;
  author: string;
  announcement?: boolean;
  time: string;
  badge: { label: string; background: string; color: string };
  recipient: string;
  content: string;
  photoLabel?: string;
  likes: number;
  comments: number;
};
```

Datos fijos:

- `POSTS` contiene tres entradas: `logro-1` (Mateo, 14:20, 3 likes, 1 comentario), `actividad-1` (Mateo, 09:40, foto "Foto · pintando con témperas", 5 likes, 2 comentarios) y `anuncio-1` (Anuncio general, 07:50, 8 likes, 0 comentarios).
- El usuario ("Caro Giménez", inicial "C"), la sala ("Sala Soles") y el centro ("OpenDayCare") están fijos en `components/sidebar.tsx` y `app/page.tsx`.
- No hay persistencia ni estado cliente.

## Plan de implementación

1. Configurar `Fredoka` y `Nunito` en `app/layout.tsx` y los estilos base de `app/globals.css`. La app sigue arrancando con la página existente.
2. Crear los iconos SVG reutilizables en `components/icons.tsx` (logo, navegación, cámara, corazón, comentario, foto, megáfono y logout).
3. Crear `components/sidebar.tsx` con la marca, CTA, navegación activa, bloque de usuario y logout, todo con `href="#"`.
4. Crear `components/post-card.tsx` con el tipo `Post` y la tarjeta reutilizable para logro, actividad y anuncio.
5. Sustituir `app/page.tsx` por el feed estático: cabecera, compositor, separador, constante `POSTS` y composición de `Sidebar` y `PostCard`.

## Criterios de aceptación

- [ ] `npx tsc --noEmit` termina sin errores.
- [ ] `npm run build` completa y `/` se genera como contenido estático.
- [ ] `npx eslint app components` termina sin errores.
- [ ] A 920×540, `/` se ve equivalente a `references/screenshots/feed.png`: sidebar de 248px, fondo `#F6ECDF`, tarjetas `#FFFDF9`, bordes `#ECE0D0` y sombras del prototipo.
- [ ] La cabecera usa `Fredoka` y el cuerpo usa `Nunito` según `getComputedStyle`.
- [ ] La sidebar muestra "OpenDayCare", "Sala Soles", "Nueva publicación", "Feed" activo, "Niños", "Avisos", "Mi cuenta", "Caro Giménez", "Maestra · Soles" y un enlace con `title="Cerrar sesión"`.
- [ ] El encabezado principal muestra "GUARDERÍA · SALA SOLES", "Buenas, Caro" y "12 niños · martes 17 jun".
- [ ] El compositor muestra "Compartí un momento…" y el icono de cámara.
- [ ] Se renderizan exactamente tres posts: LOGRO con 3 y 1, ACTIVIDAD con hueco de foto y 5 y 2, y ANUNCIO con 8 y 0.
- [ ] Todos los enlaces de la página tienen `href="#"`.
- [ ] No existe autenticación, base de datos, API route ni estado cliente.
- [ ] No se añaden media queries ni comportamiento responsive; en escritorio se mantienen las medidas del prototipo.

## Decisiones tomadas y descartadas

- **Sí:** estilos inline copiados del prototipo en lugar de clases Tailwind. Garantiza valores idénticos en sombras, radios, tamaños y espaciados.
- **No:** traducir todos los estilos a utilidades Tailwind. Añade riesgo de deriva visual sin beneficio para el objetivo de fidelidad.
- **Sí:** `next/font/google` para `Fredoka` y `Nunito`. Las fuentes se sirven desde el proyecto e integran con el layout de Next.
- **No:** `<link>` directo a Google Fonts como en el HTML de referencia. Mantiene dependencia de red externa.
- **Sí:** `href="#"` en todos los enlaces. No hay rutas ni autenticación en este alcance.
- **No:** enlazar ya a rutas futuras como `/ninos` o `/crear-publicacion`. Provocarían 404.
- **Sí:** server component estático con `POSTS` fijo. No hay datos reales ni estado que justifique cliente.
- **No:** interacciones de like, comentario o edición. Pertenecen a otro spec.
- **Sí:** solo escritorio, sin media queries. El objetivo es reproducir el prototipo tal cual.
- **Sí:** separar `Sidebar`, `PostCard` e iconos en `components/`. Evita duplicar el marcado de los tres posts y prepara la reutilización en futuras pantallas.
- **Sí:** mantener `@import "tailwindcss"` y tokens de fuente en `app/globals.css`, sobrescribiendo la base con los valores de la referencia.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| `npm run lint` falla por errores preexistentes en `references/pantallas/support.js`. | Verificar solo `npx eslint app components` y no modificar el runtime generado. |
| El diseño depende de medidas y copy de `references/pantallas/feed.dc.html`. | Tratar ese HTML y `references/screenshots/feed.png` como fuente de verdad al ajustar estilos. |
| Las fuentes de Google se descargan al construir si no están en caché. | Mantener las fuentes con `next/font` y verificar con `npm run build`. |

## Lo que **no** está en este spec

- Autenticación, sesiones y base de datos.
- Navegación real y resto de pantallas de la guardería.
- Interacciones de like, comentarios, editar, crear publicación o cerrar sesión.
- Diseño responsive o móvil.
- Cambios en los archivos de `references/`.

Cada uno de esos puntos, si llega, va en su propio spec.
