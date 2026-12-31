# SPEC 02 — Niños y perfil del niño estáticos

> **Estado:** Implementado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-31
> **Objetivo:** Renderizar las pantallas `/ninos` y `/ninos/[id]` como interfaces estáticas fieles a `references/pantallas/ninos.dc.html` y `references/pantallas/perfil-nino.dc.html`, sin backend ni estado cliente.

## Alcance

**In:**

- Ruta `/ninos` (`app/ninos/page.tsx`) con la lista de los 8 niños del prototipo.
- Ruta `/ninos/[id]` (`app/ninos/[id]/page.tsx`) con ficha estática solo para `mateo` (`generateStaticParams` con `mateo`; cualquier otro id devuelve 404).
- Cabecera "GESTIÓN / Niños", botón "Agregar niño", buscador decorativo "Buscar niño…", separador "SALA SOLES · 8 niños" y grid de 2 columnas con las 8 tarjetas.
- Tarjeta de niño con avatar de inicial, nombre, "edad · padres vinculados" y badge opcional (`MANÍ`, `VINCULAR`, `LACTOSA`). Todas enlazan a `/ninos/mateo`.
- Ficha con "Volver a Niños" (`/ninos`), avatar `M`, "Mateo Fernández", "3 años · Sala Soles", botón "Editar" (`#`), aviso "Alergias y notas", filas de fecha de nacimiento/sala/ingreso, botón "Resumen del día" (`#`) y tarjeta "PADRES VINCULADOS" con Lucía (`ACTIVA`), Diego (`PENDIENTE`) y "Vincular otro padre" (`#`).
- `Sidebar` con prop `active` (`"feed" | "kids"`, por defecto `"feed"`): Feed enlaza a `/` y Niños a `/ninos` con `next/link`; Avisos, Mi cuenta, Nueva publicación y logout siguen con `href="#"`. Ambas pantallas nuevas muestran Niños activo.
- Datos y tipos compartidos en `components/kids-data.ts`.
- Componentes reutilizables: `InitialAvatar`, `KidCard`, `ChildProfile`.
- Iconos nuevos en `components/icons.tsx`: búsqueda, chevron derecha, chevron izquierda, alerta y sol.
- Metadatos de página: "OpenDayCare · Niños" y "OpenDayCare · Mateo Fernández".
- Solo escritorio, estilos inline del prototipo, fuentes `Fredoka`/`Nunito` ya configuradas.

**Fuera de alcance (para futuros specs):**

- Filtrado del buscador y cualquier estado cliente.
- Backend, base de datos, API routes, autenticación o persistencia.
- Páginas de `agregar-nino`, `resumen-dia`, `vincular-padre`, `crear-publicacion`, `avisos`, `mi-cuenta` o `login`.
- Fichas de niños distintos de Mateo.
- Edición, creación o vinculación real de niños y padres.
- Diseño responsive o móvil.
- Cambios en `references/`.

## Modelo de datos

En `components/kids-data.ts`:

```ts
export type AvatarColors = { background: string; color: string };

export type KidBadge = { label: string; background: string; color: string };

export type Parent = {
  id: string;
  name: string;
  role: "Mamá" | "Papá";
  statusLabel: string;
  badge: KidBadge;
  avatar: AvatarColors;
};

export type Kid = {
  id: string;
  name: string;
  age: number;
  parentCount: number;
  avatar: AvatarColors;
  badge?: KidBadge;
  profile?: {
    birthDate: string;
    room: string;
    joinedAt: string;
    allergies: string;
    parents: Parent[];
  };
};

export const KIDS: Kid[];
```

Datos fijos:

- Los 8 niños del prototipo en el mismo orden: Mateo Fernández, Sofía Méndez, Benjamín Ruiz, Valentina Soto, Tomás Díaz, Emma Castro, Lucas Romero y Olivia Vega, con sus colores de avatar, edades y número de padres del HTML de referencia.
- Badges: `MANÍ` en Mateo, `VINCULAR` en Valentina y `LACTOSA` en Tomás, con los colores del prototipo.
- Solo `mateo` incluye `profile`: "12 mar 2022", sala "Soles", ingreso "feb 2025", texto de alergias del prototipo y padres Lucía Fernández (`Mamá`, `activa`, badge `ACTIVA`) y Diego Fernández (`Papá`, `invitación enviada`, badge `PENDIENTE`).
- Sin persistencia ni estado cliente.

## Plan de implementación

1. Añadir en `components/icons.tsx` los iconos `SearchIcon`, `ChevronRightIcon`, `ChevronLeftIcon`, `AlertTriangleIcon` y `SunIcon` con los SVG del prototipo. La app sigue funcional.
2. Actualizar `components/sidebar.tsx`: prop `active` con valor por defecto `"feed"`, `Link` de `next/link` para Feed (`/`) y Niños (`/ninos`), resto de destinos en `#`. `/` se ve igual y gana el enlace a `/ninos`.
3. Crear `components/kids-data.ts` con los tipos, `KIDS` y el helper `getKid(id)`.
4. Crear `components/initial-avatar.tsx` (círculo con inicial, tamaño y colores parametrizables) y `components/kid-card.tsx` (`Link` a `/ninos/mateo`, badge opcional, texto "edad · padres vinculados").
5. Crear `app/ninos/page.tsx`: server component estático con `Sidebar active="kids"`, cabecera, buscador decorativo, separador y grid de `KidCard`, más `metadata.title`.
6. Crear `components/child-profile.tsx` con la composición de la ficha (cabecera, aviso de alergias, filas de datos, acciones y tarjeta de padres) y `app/ninos/[id]/page.tsx` con `generateStaticParams` (`[{ id: "mateo" }]`), `dynamicParams = false`, `getKid` + `notFound()` y `metadata`. Verificar `/ninos/mateo` y 404 en otros ids.

## Criterios de aceptación

- [ ] `npx tsc --noEmit` termina sin errores.
- [ ] `npm run build` completa y genera `/ninos` y `/ninos/mateo` como contenido estático.
- [ ] `npx eslint app components` termina sin errores.
- [ ] A 920×540, `/ninos` se ve equivalente a `references/screenshots/ninos.png`: sidebar 248px, contenedor 880px y grid de 2 columnas con los valores del prototipo.
- [ ] `/ninos` muestra "GESTIÓN", "Niños", "Agregar niño", el buscador con placeholder "Buscar niño…", "SALA SOLES", "8 niños" y exactamente 8 tarjetas con los nombres, edades y padres vinculados del prototipo.
- [ ] Los badges `MANÍ`, `VINCULAR` y `LACTOSA` aparecen solo en Mateo, Valentina y Tomás con sus colores del prototipo.
- [ ] Cada tarjeta de `/ninos` enlaza a `/ninos/mateo`.
- [ ] La sidebar muestra "Niños" activo (`#FBE3D8` / `#D9583C`, peso 800) en `/ninos` y `/ninos/mateo`, y "Feed" activo en `/`; Feed enlaza a `/` y Niños a `/ninos`.
- [ ] `/ninos/mateo` muestra "Volver a Niños" (`/ninos`), avatar `M`, "Mateo Fernández", "3 años · Sala Soles", "Editar", "Alergias y notas" con el texto del prototipo, "12 mar 2022", "Soles", "feb 2025", "Resumen del día", "PADRES VINCULADOS", Lucía Fernández con `ACTIVA`, Diego Fernández con `PENDIENTE` y "Vincular otro padre".
- [ ] `/ninos/mateo` muestra la cabecera en `Fredoka` y el cuerpo en `Nunito` según `getComputedStyle`.
- [ ] `/ninos/otro` devuelve 404.
- [ ] Todos los enlaces a pantallas no implementadas tienen `href="#"`.
- [ ] No existe estado cliente, API route, base de datos ni filtrado del buscador.
- [ ] No se añaden media queries ni comportamiento responsive.

## Decisiones tomadas y descartadas

- **Sí:** `/ninos` y `/ninos/[id]` con solo `mateo` en `generateStaticParams`. Refleja el prototipo, donde solo existe la ficha de Mateo, y mantiene rutas limpias.
- **No:** crear rutas `/perfil-nino` o `/ninos/mateo`. El segmento dinámico permite añadir más fichas sin cambiar enlaces.
- **Sí:** todas las tarjetas enlazan a `/ninos/mateo`. Es el único perfil del prototipo y evita inventar datos de otros niños.
- **Sí:** `Sidebar` con prop `active` por defecto `"feed"`. Reutiliza el componente sin cambiar `app/page.tsx`.
- **Sí:** `next/link` para rutas reales y `<a href="#">` para el resto. Navegación cliente en lo implementado, placeholders en lo pendiente.
- **Sí:** datos compartidos en `components/kids-data.ts`. Evita duplicar nombres, colores y badges entre lista y ficha.
- **Sí:** estilos inline y server components estáticos, igual que SPEC 01. Fidelidad visual máxima sin estado innecesario.
- **No:** buscador funcional. Queda fuera de "solo interfaces y componentes".
- **Sí:** se modifica el criterio de SPEC 01 sobre enlaces en `#` para Feed y Niños en la sidebar. Son las dos únicas rutas implementadas.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| `cacheComponents: true` cambia el tratamiento de rutas dinámicas y `generateStaticParams`. | Leer `node_modules/next/dist/docs/app/api-reference/config/next-config-js/cacheComponents.md` y la guía de `generateStaticParams` antes de crear `/ninos/[id]`; verificar que `/ninos/mateo` queda prerenderizada en `npm run build`. |
| El criterio de SPEC 01 "todos los enlaces con `href=\"#\"`" deja de cumplirse en `/`. | Cambio intencional y acotado a Feed y Niños en `Sidebar`; anotado en decisiones. |
| Derivar textos como "1 padre vinculado" puede desviarse del copy del prototipo. | Calcular el texto con `parentCount` y contrastar las 8 tarjetas con `references/screenshots/ninos.png`. |

## Lo que **no** está en este spec

- Backend, datos reales, autenticación o persistencia.
- Buscador funcional y cualquier interacción cliente.
- Pantallas de agregar niño, resumen del día, vincular padre, avisos, mi cuenta o login.
- Fichas de niños distintos de Mateo.
- Diseño responsive o móvil.
- Cambios en `references/`.

Cada uno de esos puntos, si llega, va en su propio spec.
