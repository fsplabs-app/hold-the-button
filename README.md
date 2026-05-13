# Hold The Button

Juego mobile-first donde mantenés presionado un botón gigante y acumulás puntos por segundo. Ranking global en tiempo real.

[screenshot aquí]

---

## Qué necesitás antes de empezar

Vas a necesitar crear cuentas (gratis) en 3 servicios. Ninguno te pide tarjeta de crédito.

| Servicio | Para qué sirve | Link |
|----------|----------------|------|
| **GitHub** | Guardar tu código en la nube | https://github.com/signup |
| **Supabase** | Base de datos (guarda los scores) | https://supabase.com |
| **Vercel** | Publicar la web online | https://vercel.com |

También necesitás tener instalado en tu computadora:
- **Node.js** (version 18 o más nueva) — descargalo de https://nodejs.org (elegí la versión LTS, siguiente siguiente siguiente, listo)
- **Git** — descargalo de https://git-scm.com/downloads (siguiente siguiente siguiente, listo)

Para verificar que los tenés instalados, abrí una terminal (en Windows: buscá "cmd" o "PowerShell" en el menú inicio) y escribí:

```
node --version
```

Debería decir algo como `v18.17.0` o más alto. Si dice "no se reconoce el comando" es que no se instaló bien.

```
git --version
```

Debería decir algo como `git version 2.42.0`. Mismo, si da error, reinstalá Git.

---

## PASO 1 — Subir el código a GitHub

### 1.1 Crear un repositorio en GitHub

1. Andá a https://github.com y logueate.
2. Arriba a la derecha hacé click en el **+** y después en **"New repository"**.
3. Completá:
   - **Repository name**: `hold-the-button`
   - **Description** (opcional): `Juego de mantener presionado un botón`
   - Dejá marcado **Public**
   - **NO** marques "Add a README file" (ya tenemos uno)
   - **NO** marques nada de .gitignore ni license
4. Hacé click en **"Create repository"**.
5. Te va a mostrar una página con instrucciones. **Dejá esa página abierta**, la vas a necesitar en un momento.

### 1.2 Subir tu código

Abrí una terminal y navegá hasta la carpeta del proyecto. Si tu proyecto está en `B:\Claude\Proyecto1\hold-the-button`, escribí:

```
cd B:\Claude\Proyecto1\hold-the-button
```

Ahora ejecutá estos comandos **uno por uno** (copiá y pegá cada línea, presioná Enter, esperá que termine, y pasá a la siguiente):

```
git init
```

```
git add -A
```

```
git commit -m "first commit"
```

```
git branch -M main
```

Ahora necesitás el link de tu repo. Volvé a la página de GitHub que dejaste abierta. Buscá donde dice algo como:

```
git remote add origin https://github.com/TU-USUARIO/hold-the-button.git
```

Copiá ESA línea completa (con tu usuario real, no "TU-USUARIO") y pegala en la terminal. Presioná Enter.

Después escribí:

```
git push -u origin main
```

Te puede pedir tu usuario y contraseña de GitHub. Si te pide contraseña y no funciona con tu contraseña normal, necesitás un "Personal Access Token":
1. Andá a https://github.com/settings/tokens
2. Click en **"Generate new token (classic)"**
3. Ponele nombre "hold-the-button", marcá el checkbox **"repo"**, y click en **"Generate token"**
4. Copiá el token (empieza con `ghp_...`) y usalo como contraseña

Si todo salió bien, refrescá tu página de GitHub y vas a ver todos tus archivos ahí.

---

## PASO 2 — Configurar Supabase (la base de datos)

Supabase es donde se guardan los puntajes de todos los jugadores.

### 2.1 Crear un proyecto en Supabase

1. Andá a https://supabase.com y hacé click en **"Start your project"**.
2. Logueate con tu cuenta de GitHub (es lo más fácil).
3. Hacé click en **"New project"**.
4. Completá:
   - **Organization**: si no tenés, te pide crear una. Ponele cualquier nombre (ej: "Personal").
   - **Name**: `hold-the-button`
   - **Database Password**: poné una contraseña y **guardala en un archivo de texto** por las dudas (no la vas a usar mucho, pero no la pierdas).
   - **Region**: elegí la más cercana a vos (ej: `South America (São Paulo)` si estás en Argentina).
5. Hacé click en **"Create new project"**.
6. Esperá 1-2 minutos mientras se crea. Vas a ver una pantalla de loading.

### 2.2 Copiar las claves de Supabase

Una vez que el proyecto esté listo:

1. En el menú de la izquierda, hacé click en el ícono de **engranaje** (Settings), o andá a **Project Settings**.
2. Hacé click en **"API"** en el menú de la izquierda (dentro de Settings).
3. Vas a ver dos datos importantes:

   - **Project URL** — algo como `https://xyzxyzxyz.supabase.co`
   - **anon public key** — un texto largo que empieza con `eyJ...`

4. **Copiá estos dos valores y guardalos en un archivo de texto.** Los vas a necesitar en el paso 3.

### 2.3 Crear la tabla de scores

Ahora necesitás crear la tabla donde se van a guardar los puntajes.

1. En el menú de la izquierda de Supabase, hacé click en **"SQL Editor"** (ícono de `</>`).
2. Se abre un editor de texto. **Borrá todo** lo que haya escrito ahí.
3. Copiá y pegá TODO este bloque:

```sql
CREATE TABLE scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  player_name TEXT NOT NULL CHECK (char_length(player_name) BETWEEN 1 AND 20),
  score REAL NOT NULL CHECK (score > 0),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_scores_ranking ON scores (score DESC);

ALTER TABLE scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Scores visibles para todos"
  ON scores FOR SELECT
  USING (true);

CREATE POLICY "Cualquiera puede enviar score"
  ON scores FOR INSERT
  WITH CHECK (true);

ALTER PUBLICATION supabase_realtime ADD TABLE scores;
```

4. Hacé click en el botón **"Run"** (o presioná Ctrl+Enter).
5. Abajo debería decir **"Success. No rows returned"** — eso está bien, significa que funcionó.

### 2.4 Verificar que se creó la tabla

1. En el menú de la izquierda, hacé click en **"Table Editor"** (ícono de tabla).
2. Deberías ver una tabla llamada **"scores"** en la lista.
3. Si la ves, todo está bien. Si no la ves, volvé al paso 2.3 y fijate si el SQL se ejecutó sin errores.

---

## PASO 3 — Deploy en Vercel (publicar online)

### 3.1 Conectar Vercel con GitHub

1. Andá a https://vercel.com y hacé click en **"Sign Up"**.
2. Elegí **"Continue with GitHub"** y autorizá.
3. Ya estás adentro.

### 3.2 Importar el proyecto

1. En el dashboard de Vercel, hacé click en **"Add New..."** → **"Project"**.
2. Te muestra tus repos de GitHub. Buscá **"hold-the-button"** y hacé click en **"Import"**.
3. En la pantalla de configuración:
   - **Framework Preset**: debería detectar automáticamente **"Vite"**. Si no, seleccionalo del dropdown.
   - **Root Directory**: dejá vacío (no cambies nada).
   - **Build Command**: dejá el default (`npm run build` o `vite build`).
   - **Output Directory**: dejá el default (`dist`).

### 3.3 Agregar las variables de entorno (MUY IMPORTANTE)

Antes de hacer deploy, necesitás agregar las claves de Supabase. En la misma pantalla de Vercel donde estás:

1. Buscá la sección **"Environment Variables"** (puede que tengas que expandirla).
2. Agregá estas dos variables **una por una**:

   **Primera variable:**
   - **Name**: `VITE_SUPABASE_URL`
   - **Value**: pegá tu Project URL de Supabase (la del paso 2.2, ej: `https://xyzxyzxyz.supabase.co`)
   - Hacé click en **"Add"**

   **Segunda variable:**
   - **Name**: `VITE_SUPABASE_ANON_KEY`
   - **Value**: pegá tu anon public key de Supabase (la del paso 2.2, el texto largo que empieza con `eyJ...`)
   - Hacé click en **"Add"**

3. Verificá que las dos variables están listadas.

### 3.4 Deploy

1. Hacé click en **"Deploy"**.
2. Esperá 1-2 minutos. Vas a ver un log con el progreso del build.
3. Si todo salió bien, vas a ver un mensaje de **"Congratulations!"** con un preview de tu sitio.
4. Tu juego ya está online en una URL tipo: `https://hold-the-button-xxxxx.vercel.app`

### 3.5 Configurar dominio personalizado (opcional)

Si querés que la URL sea `holdthebutton.vercel.app` (sin los caracteres random):

1. Andá a tu proyecto en Vercel → **"Settings"** → **"Domains"**.
2. Escribí `holdthebutton` y hacé click en **"Add"**.
3. Si está disponible, listo. Si no, probá otro nombre.

---

## PASO 4 — Probar que todo funciona

1. Abrí tu URL de Vercel en el celular.
2. Poné tu nombre y tocá "Jugar".
3. Mantené presionado el botón y verificá que:
   - El score sube (0.1 por cada 100ms = 1 punto por segundo).
   - Al soltar aparece el modal con tu score.
   - En Rankings aparece tu score.
4. Abrí la URL en otro celular o navegador, jugá con otro nombre, y verificá que los dos scores aparecen en el ranking.

**Si el ranking dice "Conectá Supabase para ver el ranking"**: las variables de entorno no se configuraron bien. Revisá el paso 3.3.

**Si el ranking no muestra scores nuevos en tiempo real**: revisá que ejecutaste la última línea del SQL (la de `ALTER PUBLICATION`). Volvé al SQL Editor de Supabase y ejecutá solo esa línea:

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE scores;
```

---

## Cómo correrlo en tu computadora (desarrollo local)

Si querés hacer cambios y probar en tu máquina antes de publicar:

1. Abrí una terminal en la carpeta del proyecto:
   ```
   cd B:\Claude\Proyecto1\hold-the-button
   ```

2. Creá el archivo `.env` copiando el ejemplo:
   ```
   copy .env.example .env
   ```

3. Abrí el archivo `.env` con cualquier editor de texto (Bloc de notas, VS Code, etc.) y reemplazá los valores:
   ```
   VITE_SUPABASE_URL=https://TU-PROJECT-ID.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ-TU-CLAVE-LARGA-AQUI
   VITE_APP_URL=http://localhost:5173
   ```

4. Instalá las dependencias (solo la primera vez):
   ```
   npm install
   ```

5. Arrancá el servidor de desarrollo:
   ```
   npm run dev
   ```

6. Abrí el navegador en `http://localhost:5173`

Para parar el servidor: presioná `Ctrl + C` en la terminal.

---

## Cómo publicar cambios

Cada vez que hagas cambios en el código y quieras que se vean online:

1. Abrí la terminal en la carpeta del proyecto.
2. Escribí estos comandos uno por uno:

```
git add -A
```

```
git commit -m "descripcion de lo que cambiaste"
```

```
git push
```

Vercel detecta automáticamente el push y re-deploya en 1-2 minutos. No tenés que hacer nada más.

---

## Monetización

### Google AdSense (ads)

El juego ya tiene placeholders para ads. Para activar ads reales:

1. Creá una cuenta en https://adsense.google.com (necesitás un sitio web activo con tráfico).
2. Google te va a dar un ID tipo `ca-pub-1234567890`.
3. En Vercel, andá a **Settings** → **Environment Variables** y agregá:
   - **Name**: `VITE_ADSENSE_ID`
   - **Value**: tu ID de AdSense
4. Re-deployá (hacé un push cualquiera a GitHub).

### Premium / Remover Ads

El botón "Remover Ads — US$1.99" abre un link configurable. Para que funcione de verdad necesitás integrar un procesador de pagos como Stripe o MercadoPago (eso ya es desarrollo más avanzado).

---

## Tech Stack

- **React 18** + Vite 5
- **Tailwind CSS 3.4** (PostCSS)
- **Framer Motion** (animaciones)
- **Lucide React** (íconos)
- **Supabase** (base de datos + realtime)
- **Vercel** (hosting)

## Licencia

MIT
#   h o l d - t h e - b u t t o n  
 