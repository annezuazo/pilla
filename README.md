# PILLA · radar de rebajas

App web instalable (PWA) hecha con React + Vite. En el móvil se instala con su icono y se abre a pantalla completa. En el ordenador se ve dentro de un marco de teléfono.

> Los datos (rebajas, tiendas, precios) son **de ejemplo** y están en `src/data.ts`. El login y los avisos todavía no tienen servidor detrás. Mira la sección "Siguientes pasos".

---

## 1. Probarla en tu ordenador

Necesitas instalar [Node.js](https://nodejs.org) (versión 20 o superior, la "LTS"). Después, en una terminal y dentro de esta carpeta:

```bash
npm install      # instala lo necesario (solo la primera vez)
npm run dev      # abre la app en http://localhost:5173
```

Para generar la versión final: `npm run build`. El resultado queda en la carpeta `dist/`.

## 2. Publicarla en internet (gratis) con Vercel

**Opción A: con GitHub (recomendada, se actualiza sola)**

1. Crea una cuenta en [github.com](https://github.com) y un repositorio nuevo llamado `pilla`.
2. Sube a ese repositorio todo el contenido de esta carpeta, excepto `node_modules` y `dist` (en GitHub: *Add file → Upload files* y arrastras los archivos).
3. Entra en [vercel.com](https://vercel.com) con tu cuenta de GitHub, pulsa **Add New → Project** y elige el repositorio `pilla`.
4. Vercel detecta que es un proyecto Vite. Pulsa **Deploy**. En un minuto tendrás un enlace del tipo `pilla-xxxx.vercel.app`.
5. Cada vez que cambies algo en GitHub, Vercel vuelve a publicar la app solo.

**Opción B: desde la terminal**

```bash
npx vercel        # te pide iniciar sesión y publica
npx vercel --prod # publica la versión definitiva
```

**Dominio propio** (por ejemplo `pilla.app`): en Vercel, *Project → Settings → Domains*.

## 3. Instalarla en el móvil

Abre el enlace publicado en el móvil:

- **iPhone (Safari):** botón Compartir → *Añadir a pantalla de inicio*.
- **Android (Chrome):** aparece "Instalar aplicación", o menú ⋮ → *Instalar aplicación*.
- Dentro de la app, en **Ajustes**, también hay un botón para instalarla.

---

## Qué hay en el código

```
src/
  main.tsx            arranque y registro del service worker (modo sin conexión)
  App.tsx             pantalla completa en el móvil, marco de teléfono en el ordenador
  PillaApp.tsx        navegación entre pantallas, barra de pestañas, avisos emergentes
  store.tsx           estado de la app (lo que se guarda en el móvil: sesión, color,
                      tiendas seguidas, rastreos, búsquedas guardadas…)
  data.ts             DATOS DE EJEMPLO → aquí se conectará la API real
  theme.ts            colores, tipografías y estilos comunes
  notify.ts           notificaciones del móvil e "instalar app"
  components/         piezas reutilizables (botones, interruptores, barra de pestañas…)
  screens/            una pantalla o grupo de pantallas por archivo
public/               iconos de la app
referencia/           los HTML originales del prototipo de Figma
```

## Qué funciona ya de verdad

- Registro con validación de correo y contraseña (8 caracteres + un número).
- Se recuerda la sesión, el color elegido, las tiendas que sigues, tus rastreos y tus búsquedas guardadas (en el propio móvil).
- El buscador filtra de verdad por texto y por filtros.
- El Francotirador guarda rastreos con precio objetivo, y aparecen en *Avisos*.
- Compartir por WhatsApp, copiar enlace o compartir con el menú del móvil.
- "Cómo llegar" abre Google Maps.
- "Avisarme en el móvil" pide permiso y lanza una notificación real.
- Se instala como app y abre sin conexión.

## Siguientes pasos para que sea una app real

1. **Servidor y base de datos** (Supabase o Firebase): cuentas reales con Google/Apple/email y guardar los datos de cada usuario en la nube, no solo en el móvil.
2. **Rebajas reales:** redes de afiliados (Awin, Tradedoubler…), catálogos de tiendas o lectura de precios de sus webs (respetando sus condiciones de uso). Un proceso diario guarda los precios y así salen el "mínimo histórico" y el Francotirador de verdad.
3. **Avisos push desde el servidor** (Firebase Cloud Messaging u OneSignal), para avisar aunque la app esté cerrada.
4. **Mapa real** con Google Maps o Mapbox y la ubicación del usuario.
5. **App Store y Google Play:** empaquetar este mismo código con Capacitor.
6. **Legal:** política de privacidad, aviso legal y cumplimiento del RGPD.
