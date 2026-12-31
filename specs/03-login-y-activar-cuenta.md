# SPEC 03 — Login y activación de cuenta estáticos

> **Estado:** Implementado
> **Depende de:** SPEC 01, SPEC 02
> **Fecha:** 2026-12-31
> **Objetivo:** Renderizar las pantallas `/login` y `/activar-cuenta` como interfaces estáticas fieles a `references/pantallas/login.dc.html` y `references/pantallas/activar-cuenta.dc.html`, sin selector de rol ni backend.

## Alcance

**In:**

- Ruta `/login` (`app/login/page.tsx`) como server component estático con el layout de dos columnas del prototipo: panel izquierdo degradado y formulario a la derecha.
- Panel izquierdo de `/login`: marca "OpenDayCare" con icono de sol, titular "El día de cada niño, compartido con su familia.", subtítulo y pie "🌿 Guardería Sala Soles".
- Formulario de `/login` sin bloque "INGRESO COMO": encabezado "Iniciar sesión", subtítulo "Ingresá para ver el día de hoy.", campos EMAIL y CONTRASEÑA, texto "¿Olvidaste tu contraseña?", botón "Iniciar sesión" y pie "¿Te invitó la guardería? Activá tu cuenta".
- `/login` con email precargado `caro@opendaycare.com` y contraseña vacía con placeholder `••••••••`.
- Ruta `/activar-cuenta` (`app/activar-cuenta/page.tsx`) como server component estático centrado con ancho máximo 440px.
- Contenido de `/activar-cuenta`: icono de marca, titular "Bienvenida a OpenDayCare", subtítulo, tarjeta de invitación de Mateo, campos CÓDIGO DE INVITACIÓN, EMAIL y CREAR CONTRASEÑA con los valores del prototipo, consentimiento de fotos marcado, botón "Activar mi cuenta" y pie "¿Ya tenés cuenta? Iniciar sesión".
- Componente reutilizable `components/auth-field.tsx` para etiqueta en mayúsculas + input con los estilos del prototipo.
- `LogoIcon` en `components/icons.tsx` acepta `size` opcional (por defecto 21) y nuevo `CheckIcon`.
- Enlaces: "Iniciar sesión" de `/login` → `/`; "Activá tu cuenta" → `/activar-cuenta`; "Iniciar sesión" de `/activar-cuenta` → `/login`; "Activar mi cuenta" → `#`; "¿Olvidaste tu contraseña?" queda como texto no interactivo.
- Logout de `Sidebar` (`components/sidebar.tsx`) enlaza a `/login` con `next/link`.
- Metadatos de página: "OpenDayCare · Iniciar sesión" y "OpenDayCare · Activar cuenta".
- Solo escritorio, estilos inline del prototipo, fuentes `Fredoka`/`Nunito` ya configuradas.

**Fuera de alcance (para futuros specs):**

- Autenticación real, sesiones, logout funcional, cookies o redirecciones protegidas.
- Selector Personal/Familia y cualquier estado cliente en el login.
- Envío de formularios, validaciones, mostrar/ocultar contraseña, recuperar contraseña o canje real del código de invitación.
- Backend, base de datos, API routes o persistencia.
- Ruta `/familia-feed` o cualquier pantalla de familia.
- Diseño responsive o móvil.
- Cambios en `references/`.

## Modelo de datos

No introduce estructuras de datos nuevas ni estado cliente. Valores fijos:

- `/login`: email inicial `caro@opendaycare.com`, placeholder de contraseña `••••••••`.
- `/activar-cuenta`: código `7K4P9`, email `lucia.fernandez@gmail.com`, contraseña `contraseña`, tarjeta "Te invitaron a seguir a" / "Mateo · Sala Soles" con inicial `M`, consentimiento marcado por defecto.

## Plan de implementación

1. En `components/icons.tsx`, añadir prop `size = 21` a `LogoIcon` y crear `CheckIcon` (trazo blanco, 15px) con el SVG del prototipo. La app sigue igual.
2. En `components/sidebar.tsx`, cambiar el enlace de logout a `Link` de `next/link` con `href="/login"`. El resto de la sidebar no cambia.
3. Crear `components/auth-field.tsx`: `AuthField` con `label`, `type`, `defaultValue`, `placeholder` e `inputStyle` opcional; etiqueta 12px/700 mayúsculas `#94887B` e input base del prototipo.
4. Crear `app/login/page.tsx` con `metadata`, panel izquierdo y formulario usando `AuthField`; sin bloque de rol y sin `"use client"`.
5. Crear `app/activar-cuenta/page.tsx` con `metadata`, cabecera de marca, tarjeta de Mateo, tres `AuthField`, bloque de consentimiento con checkbox nativo `defaultChecked` y `CheckIcon`, botón y pie. Verificar `/login`, `/activar-cuenta` y el enlace de logout desde `/`.

## Criterios de aceptación

- [x] `npx tsc --noEmit` termina sin errores.
- [x] `npm run build` completa y genera `/login` y `/activar-cuenta` como contenido estático.
- [x] `npx eslint app components` termina sin errores.
- [x] A 920×540, `/login` reproduce el prototipo `references/pantallas/login.dc.html`: grid `1.05fr 1fr`, panel izquierdo `linear-gradient(155deg,#F6A98E 0%,#F2937A 45%,#EC7E62 100%)`, formulario con ancho máximo 392px.
- [x] `/login` muestra "OpenDayCare", "El día de cada niño, compartido con su familia.", "Publicá momentos, gestioná las salas y mantené a las familias cerca, desde un solo lugar." y "🌿 Guardería Sala Soles".
- [x] `/login` muestra "Iniciar sesión", "Ingresá para ver el día de hoy.", "EMAIL", "CONTRASEÑA", "¿Olvidaste tu contraseña?", "¿Te invitó la guardería?" y "Activá tu cuenta".
- [x] `/login` no contiene "INGRESO COMO", "Personal" ni "Familia".
- [x] El email de `/login` tiene valor inicial `caro@opendaycare.com` y la contraseña está vacía con placeholder `••••••••`.
- [x] El botón "Iniciar sesión" de `/login` enlaza a `/` y "Activá tu cuenta" enlaza a `/activar-cuenta`.
- [x] A 920×540, `/activar-cuenta` reproduce el prototipo `references/pantallas/activar-cuenta.dc.html`: contenedor centrado de 440px, fondo `#FBF4EC` e icono de marca de 58px.
- [x] `/activar-cuenta` muestra "Bienvenida a OpenDayCare", "Te invitaron a seguir el día de tu hijo. Creá tu contraseña para activar la cuenta.", "Te invitaron a seguir a", "Mateo · Sala Soles" con inicial `M` y los campos "CÓDIGO DE INVITACIÓN", "EMAIL" y "CREAR CONTRASEÑA".
- [x] Los campos de `/activar-cuenta` tienen valores iniciales `7K4P9`, `lucia.fernandez@gmail.com` y `contraseña`, y el campo de contraseña usa borde `#F2A78E`.
- [x] El consentimiento de fotos aparece marcado con el texto del prototipo y fondo `#FBF1D6`.
- [x] El botón "Activar mi cuenta" tiene `href="#"` y "Iniciar sesión" del pie enlaza a `/login`.
- [x] En `/`, `/ninos` y `/ninos/mateo`, el logout de la sidebar apunta a `/login`.
- [x] Las cabeceras usan `Fredoka` y el cuerpo `Nunito` según `getComputedStyle`.
- [x] Ninguna de las dos páginas tiene directiva `"use client"`, hooks ni estado.
- [x] No se añaden media queries ni comportamiento responsive.

## Decisiones tomadas y descartadas

- **Sí:** eliminar el bloque "INGRESO COMO" (Personal/Familia). Pedido explícito; sin selector no hace falta estado ni cambio de email.
- **No:** dejar los botones de rol solo visuales. Añaden ruido sin funcionalidad y contradicen el pedido.
- **Sí:** email precargado `caro@opendaycare.com`. Es el valor visible del prototipo y mantiene la fidelidad visual.
- **Sí:** server components estáticos con inputs no controlados. Sigue la convención de SPEC 01 y SPEC 02; no hay auth real.
- **Sí:** compartir `AuthField` entre ambas pantallas. Evita duplicar etiquetas e inputs con los mismos estilos.
- **Sí:** `LogoIcon` con prop `size` por defecto 21. Reutiliza el icono sin cambiar el resto de pantallas.
- **Sí:** "Iniciar sesión" en `/login` enlaza a `/`. Es el único destino de staff implementado.
- **No:** "Activar mi cuenta" → `/`. `/` es el feed de staff de SPEC 01, no el de familia, que no existe; queda en `#`.
- **Sí:** logout de la sidebar → `/login`. Cierra el flujo visual de vuelta al acceso.
- **Sí:** "¿Olvidaste tu contraseña?" como `span` con cursor pointer, igual que el prototipo. No hay flujo de recuperación.
- **Sí:** estilos inline y solo escritorio. Consistencia con specs anteriores.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| No existen capturas `login.png` ni `activar-cuenta.png` en `references/screenshots/`. | Usar los HTML `references/pantallas/login.dc.html` y `activar-cuenta.dc.html` renderizados como referencia visual con Playwright. |
| El checkbox de consentimiento con estilos propios y `defaultChecked` puede perder accesibilidad si se oculta el input nativo. | Mantener un `input` real o `sr-only` dentro del `label`; verificar que se marca y desmarca. |
| `cacheComponents: true` podría afectar el prerender de las rutas nuevas. | Mantener ambas páginas sin datos dinámicos y verificar que `npm run build` las marque como estáticas. |

## Lo que **no** está en este spec

- Autenticación real, sesiones, cookies, logout funcional o rutas protegidas.
- Selector Personal/Familia y estado cliente en el login.
- Envío, validación o recuperación de contraseña y canje real de invitaciones.
- Backend, base de datos o persistencia.
- Feed de familia o cualquier otra pantalla no listada en el alcance.
- Diseño responsive o móvil.
- Cambios en `references/`.

Cada uno de esos puntos, si llega, va en su propio spec.
