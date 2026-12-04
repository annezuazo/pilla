# PILLA · radar de rebajas

App web instalable (PWA) hecha con React + Vite, con su web de presentación:

- **En el móvil** (o con la app instalada), el enlace abre directamente la app a pantalla completa.
- **En el ordenador**, `/` es la web de presentación (ES/EUS), con la app funcionando dentro del móvil del inicio, y `/app` abre la app en un marco de teléfono.

> Las rebajas, tiendas y precios son **de ejemplo** (`src/data.ts`). Las **cuentas y los datos de cada usuario** funcionan de verdad cuando conectas Supabase (sección 4). Sin Supabase, la app funciona en "modo demo" y guarda todo solo en el móvil.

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

## 4. Cuentas reales con Supabase

1. Crea una cuenta en [supabase.com](https://supabase.com) → **New project**. Nombre: `pilla`. Región: *West EU (Ireland)* o *Central EU (Frankfurt)*. Apunta la contraseña de la base de datos.
2. **Crear las tablas:** menú izquierdo → **SQL Editor** → *New query* → pega todo el contenido de `supabase/schema.sql` → **Run**. Tiene que decir *Success*.
3. **Copiar las claves:** pulsa **Connect** (arriba) o ve a *Project Settings → API*. Copia la **Project URL** y la clave **anon / publishable**. Esta clave es pública y se puede poner en la app. La clave `service_role` / `secret` NO se pone nunca.
4. **Ponerlas en Vercel:** proyecto `pilla` → **Settings → Environment Variables** y añade:
   - `VITE_SUPABASE_URL` = la Project URL
   - `VITE_SUPABASE_ANON_KEY` = la clave anon
   Después: **Deployments** → los tres puntos del último → **Redeploy**.
5. **Decir a Supabase cuál es tu web:** *Authentication → URL Configuration* → en **Site URL** pon tu enlace de Vercel (por ejemplo `https://pilla-xxxx.vercel.app`) y añádelo también en **Redirect URLs**. Así los correos de confirmación llevan a tu app.
6. Abre la app, crea una cuenta y confirma el correo. En Supabase, en *Authentication → Users*, verás tu usuaria; en *Table Editor*, tus datos.

**Opcional, entrar con Google:** en Google Cloud crea un "OAuth client ID" (tipo *Web*), pega su ID y secreto en Supabase (*Authentication → Sign In / Providers → Google*) y añade en Vercel `VITE_GOOGLE_LOGIN=true`. La guía oficial: https://supabase.com/docs/guides/auth/social-login/auth-google

**Entrar con Apple** necesita una cuenta de Apple Developer (de pago), así que de momento el botón avisa de que llegará pronto.

> El plan gratuito de Supabase sobra para empezar. Ojo: si un proyecto gratuito pasa una semana sin actividad, Supabase lo pausa. Se reactiva desde el panel.

---

## Qué hay en el código

```
src/
  main.tsx            arranque y registro del service worker (modo sin conexión)
  App.tsx             decide qué se ve: app en el móvil, presentación o /app en el ordenador
  Gate.tsx            espera a saber si hay sesión antes de enseñar la app
  landing/            web de presentación: Landing.tsx (secciones), landing.css (estilo y
                      animaciones), effects.ts (fondo vivo, scroll), i18n.ts (textos ES/EUS)
  PillaApp.tsx        navegación entre pantallas, barra de pestañas, avisos emergentes
  store.tsx           estado de la app: sesión, color, tiendas seguidas, rastreos y
                      búsquedas (en el móvil y, con cuenta, sincronizado con Supabase)
  lib/supabase.ts     conexión con Supabase (lee las claves de las variables de entorno)
  appIcon.ts          pinta el logo e icono en el color elegido
  data.ts             DATOS DE EJEMPLO → aquí se conectará la API real
  theme.ts            colores, tipografías y estilos comunes
  notify.ts           notificaciones del móvil e "instalar app"
  components/         piezas reutilizables (botones, interruptores, barra de pestañas…)
  screens/            una pantalla o grupo de pantallas por archivo
public/               iconos de la app
supabase/schema.sql   tablas y reglas de seguridad de la base de datos
referencia/           los HTML originales del prototipo de Figma
```

## Qué funciona ya de verdad

- Modo oscuro (por defecto) y claro, con 7 colores, en Ajustes. El modo se guarda en cada dispositivo; el color, en la cuenta.
- Entrada y bienvenida animadas; con la sesión guardada se entra directo al inicio.
- Registro con validación de correo y contraseña (8 caracteres + un número).
- Se recuerda la sesión, el color elegido, las tiendas que sigues, tus rastreos y tus búsquedas guardadas (en el propio móvil).
- El buscador filtra de verdad por texto y por filtros.
- El Francotirador guarda rastreos con precio objetivo, y aparecen en *Avisos*.
- Compartir por WhatsApp, copiar enlace o compartir con el menú del móvil.
- "Cómo llegar" abre Google Maps.
- "Avisarme en el móvil" pide permiso y lanza una notificación real.
- Se instala como app y abre sin conexión.

## Siguientes pasos para que sea una app real

1. ~~Cuentas reales y datos en la nube~~ → hecho con Supabase (sección 4).
2. **Rebajas reales:** redes de afiliados (Awin, Tradedoubler…), catálogos de tiendas o lectura de precios de sus webs (respetando sus condiciones de uso). Un proceso diario guarda los precios y así salen el "mínimo histórico" y el Francotirador de verdad.
3. **Avisos push desde el servidor** (Firebase Cloud Messaging u OneSignal), para avisar aunque la app esté cerrada.
4. **Mapa real** con Google Maps o Mapbox y la ubicación del usuario.
5. **App Store y Google Play:** empaquetar este mismo código con Capacitor.
6. **Legal:** política de privacidad, aviso legal y cumplimiento del RGPD.
