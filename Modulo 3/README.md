# Recetario Connect — NativeScript Angular + Express + Redux

Proyecto académico que integra una app móvil NativeScript/Angular con una API Express publicada mediante Ngrok.

## Estructura

- `src/`: aplicación móvil NativeScript + Angular.
- `src/app/core/services/receta-api.service.ts`: servicio Angular que realiza HTTP GET.
- `src/app/core/config/api.config.ts`: URL base de Ngrok configurable.
- `src/app/core/services/usuario.service.ts`: persistencia del nombre con `ApplicationSettings`.
- `src/app/core/services/favoritos.service.ts`: favoritos persistidos con `ApplicationSettings`.
- `src/app/store/`: actions, reducer y selector de NgRx Store (patrón Redux).
- `server/`: API Express con filtro por querystring.

## 1. Ejecutar la API Express

Requiere Node.js instalado.

```bash
cd server
npm install
npm start
```

Prueba local: abre `http://localhost:3000/api/recetas` o `http://localhost:3000/api/recetas?q=atun`.

## 2. Publicar con Ngrok

En otra terminal:

```bash
ngrok http 3000
```

Copia la URL HTTPS que Ngrok muestra, por ejemplo `https://abcd-1234.ngrok-free.app`, y pégala en:

`src/app/core/config/api.config.ts`

```ts
export const API_CONFIG = { baseUrl: 'https://TU-URL-DE-NGROK.ngrok-free.app' };
```

No agregues `/api/recetas` al `baseUrl`, porque el servicio ya concatena esa ruta. La URL gratuita de Ngrok puede cambiar cuando reinicias el túnel.

## 3. Ejecutar NativeScript

Desde la carpeta raíz:

```bash
npm install
ns run android
```

Para iOS (requiere macOS y Xcode): `ns run ios`.

## 4. Cómo se demuestra cada requisito

1. Express expone `GET /api/recetas` y filtra con `q` y `categoria`.
2. En “Buscar recetas” escribe una palabra y pulsa Buscar; el resultado llega desde el servidor.
3. La URL pública se configura en `api.config.ts`.
4. `RecetaApiService` centraliza `HttpClient.get`; el componente no realiza HTTP directamente.
5–6. “Settings” lee y guarda el nombre con `ApplicationSettings` (persistencia local).
7–8. El corazón agrega/quita favoritos; la sección Favoritos observa `favoritos$`.
9. “Leer ahora” despacha `agregarALectura`.
10. Inicio consume `selectElementosLectura` con `store.select(...)` y `async`, por lo que la lista se actualiza reactivamente.

## 5. Pruebas rápidas de API

```bash
curl "http://localhost:3000/api/recetas?q=atun"
curl "http://localhost:3000/api/recetas?categoria=Comida"
curl "http://localhost:3000/api/recetas?q=arroz&categoria=Comida"
```

## Notas

- NgRx Store es la implementación de Redux para Angular: actions → reducer → store → selector.
- Los favoritos y el usuario se guardan en el dispositivo. La lista “Leer ahora” se mantiene en el Store en memoria durante la sesión de la app.
- La aplicación necesita conexión a Internet para consultar la API publicada en Ngrok.
- Este paquete contiene el código fuente; instala dependencias y configura tu URL real de Ngrok antes de ejecutar.
