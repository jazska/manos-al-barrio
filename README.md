# Despliegue de Manos al Barrio (Render + Vercel)

Actualizado el 11 de diciembre de 2026.

## Antes de empezar

El servidor (`server/`) va en Render y el front (React + Vite) en Vercel. Los dos leen el mismo repo `jazska/manos-al-barrio` desde `main`, y la base de datos sigue en MongoDB Atlas.

| Pieza | Dónde | Variables que necesita |
| --- | --- | --- |
| Base de datos | MongoDB Atlas (cluster `mab`, base `manos_al_barrio`) | Ninguna |
| Servidor Express | Render, Web Service gratis | `MONGODB_URI`, `CORS_ORIGIN` (Render pone `PORT`) |
| Front React | Vercel, plan Hobby | `VITE_API_URL` |

El orden importa porque cada pieza necesita la dirección de la anterior:

1. Atlas: cambias la contraseña y armas la nueva cadena de conexión.
2. Render: con esa cadena obtienes la URL del servidor.
3. Vercel: con la URL del servidor obtienes la URL del front.
4. Render otra vez: pones la URL del front en `CORS_ORIGIN`.

Necesitas iniciar sesión en Render y en Vercel con tu cuenta de GitHub (`jazska`), para que puedan leer el repo.

Por qué: el navegador solo deja que el front de Vercel le pida datos al servidor si el servidor lo autoriza con CORS. Por eso el paso 4 cierra el ciclo.

## Paso 1 · Atlas: nueva contraseña y acceso de red

La contraseña actual circuló en un chat, así que la cambias antes de subirla a Render.

1. En Atlas, entra a **Security → Database Access**, busca `jazska_db_user` y pulsa **Edit → Edit Password**.
2. Pulsa **Autogenerate Secure Password**, cópiala y guarda los cambios. Usa una sin símbolos raros (`@`, `:`, `/`, `#`), porque romperían la cadena de conexión.
3. Entra a **Security → Network Access** y comprueba que existe la entrada `0.0.0.0/0`. Si no está, agrégala con **Add IP Address → Allow Access from Anywhere**.
4. Arma la cadena de conexión con la contraseña nueva. Tiene la misma forma que `server/.env.example`:

```text
mongodb+srv://jazska_db_user:CONTRASENA_NUEVA@<tu-cluster>.mongodb.net/manos_al_barrio?retryWrites=true&w=majority
```

5. Pon esa cadena en tu `server/.env` local, corre `npm run dev` dentro de `server` y abre `http://localhost:3000/api/salud` para comprobar que conecta.

Por qué `0.0.0.0/0`: Render no tiene una IP fija en el plan gratis, así que Atlas tiene que aceptar conexiones de cualquier IP. Lo que protege la base es el usuario y la contraseña.

La cadena nunca va en el repo, en un Doc ni en un chat. Solo va en tu `.env` y en Render.

## Paso 2 · Servidor en Render

1. En [render.com](https://render.com), pulsa **New → Web Service** y conecta el repo `jazska/manos-al-barrio`.
2. Llena el formulario así:

| Campo | Valor |
| --- | --- |
| Name | `manos-al-barrio-api` (define la URL) |
| Branch | `main` |
| Root Directory | `server` |
| Runtime / Language | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |

3. En **Environment Variables**, agrega:
   - `MONGODB_URI` = la cadena del paso 1.
   - `CORS_ORIGIN` = `http://localhost:5173` por ahora. La cambias en el paso 4.
   - No agregues `PORT`: Render lo pone solo y `server.js` ya lo lee con `process.env.PORT`.
4. Pulsa **Deploy Web Service** y espera a que el log diga `Servidor escuchando en el puerto ...`.
5. Copia la URL que te da Render, del tipo `https://manos-al-barrio-api.onrender.com`, y abre `https://manos-al-barrio-api.onrender.com/api/salud` en el navegador. Debe responder.
6. Abre también `/api/jornadas`. Debe salir un arreglo, aunque sea `[]`.

Por qué `Root Directory = server`: el repo tiene el front en la raíz y el servidor en `server/`. Así Render instala y arranca solo el servidor, con su propio `package.json`.

Ojo con el plan gratis: el servidor se duerme tras 15 minutos sin visitas y tarda cerca de un minuto en despertar ([Render](https://render.com/docs/free)). Antes de una presentación, abre `/api/salud` un par de minutos antes.

## Paso 3 · Front en Vercel

1. En [vercel.com](https://vercel.com), pulsa **Add New → Project** e importa `jazska/manos-al-barrio`.
2. Vercel detecta Vite solo. Deja **Root Directory** en la raíz (`./`), **Build Command** `npm run build` y **Output Directory** `dist`.
3. En **Environment Variables**, agrega `VITE_API_URL` = la URL de Render + `/api`, por ejemplo `https://manos-al-barrio-api.onrender.com/api`. Va sin barra al final.
4. Pulsa **Deploy**. Al terminar, copia la URL del proyecto, del tipo `https://manos-al-barrio.vercel.app`.

Por qué la variable empieza con `VITE_`: Vite solo pasa al navegador las variables con ese prefijo, y las escribe dentro del código al compilar ([Vite](https://vite.dev/guide/env-and-mode)). Por eso, si cambias `VITE_API_URL` en Vercel, tienes que volver a desplegar (**Deployments → ⋯ → Redeploy**) para que el cambio se aplique.

El archivo `.env.development` del repo (`http://localhost:3000/api`) solo se usa con `npm run dev`. En Vercel manda la variable que pusiste en el panel.

El `vercel.json` del repo reescribe cualquier ruta a `index.html`. Sin él, abrir directamente `/jornadas/123` o pulsar F5 en esa página daría un error 404 de Vercel, porque ese archivo no existe: la ruta la resuelve React Router en el navegador.

## Paso 4 · Conectar CORS y probar

1. En Render, entra al servicio, abre **Environment** y cambia `CORS_ORIGIN` por la URL de Vercel exacta, sin barra al final: `https://manos-al-barrio.vercel.app`.
2. Si también quieres probar desde tu PC contra el servidor de Render, separa con coma: `https://manos-al-barrio.vercel.app,http://localhost:5173`. `app.js` ya divide la lista por comas.
3. Guarda con **Save, rebuild, and deploy** (o **Save and deploy**). Render reinicia el servidor con el valor nuevo.
4. Abre la URL de Vercel y recorre la aplicación:

- [ ] La página de inicio carga y "Ver jornadas" lleva a `/jornadas`.
- [ ] La lista muestra las jornadas de Atlas y el filtro por comuna funciona.
- [ ] "Publicar jornada" crea una jornada y lleva a su detalle.
- [ ] Un formulario con datos inválidos muestra los errores debajo de cada campo.
- [ ] Editar guarda los cambios.
- [ ] Eliminar pide confirmación, vuelve a la lista y muestra el aviso.
- [ ] F5 en `/jornadas/<id>` sigue mostrando el detalle.
- [ ] La jornada creada aparece en Atlas, en **Browse Collections → manos\_al\_barrio → jornadas**.

Por qué la URL exacta: el paquete `cors` compara el origen del navegador letra por letra. `https://manos-al-barrio.vercel.app/`, con barra final, no coincide con el origen y el navegador bloquea la respuesta.

Para la entrega, anota las dos URL (Vercel y Render) en el `README.md` del repo y en la tarjeta de Trello.

## Errores frecuentes

| Lo que ves | Causa probable | Qué hacer |
| --- | --- | --- |
| Log de Render: `No se pudo iniciar el servidor: bad auth` | Contraseña o usuario mal escritos en `MONGODB_URI` | Copia de nuevo la cadena del paso 1 y guarda la variable |
| Log de Render: `querySrv ENOTFOUND` o tiempo de espera agotado | Falta `0.0.0.0/0` en Network Access, o el nombre del cluster está mal | Revisa el paso 1.3 y el host de la cadena |
| Render: `Cannot find module` o `npm ERR! missing script: start` | Root Directory no es `server` | Pon `server` en Settings → Root Directory y vuelve a desplegar |
| Consola del navegador: `blocked by CORS policy` | `CORS_ORIGIN` no coincide con la URL de Vercel | Usa la URL exacta, sin barra final (paso 4.1) |
| El front dice "No se pudo conectar con el servidor" | El servidor estaba dormido o `VITE_API_URL` está mal | Abre `/api/salud`, espera un minuto y recarga. Si sigue, revisa la variable y vuelve a desplegar |
| Peticiones a `localhost:3000` en producción | Falta `VITE_API_URL` en Vercel | Agrégala y haz **Redeploy** |
| 404 de Vercel al pulsar F5 en `/jornadas/...` | Falta `vercel.json` en la raíz | Ya está en `main`, comprueba que el despliegue sea del último commit |
| La lista sale vacía sin errores | La colección en Atlas no tiene jornadas futuras | Crea una desde "Publicar jornada" |

Fuentes consultadas el 11 dic 2026: [Render · Deploy for Free](https://render.com/docs/free), [Vite · Env Variables and Modes](https://vite.dev/guide/env-and-mode), [Vercel · Vite](https://vercel.com/docs/frameworks/frontend/vite). Los nombres de los botones pueden cambiar un poco si Render, Vercel o Atlas actualizan su panel.
