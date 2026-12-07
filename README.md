# Un ratito juntas

React + Vite. Animaciones CSS, diseño responsive, filtros, buscador, favoritos persistentes y consultas por WhatsApp.

## Desarrollo

Node.js 20 o superior.

```sh
npm install
npm run dev
```

## Publicación

```sh
npm run build
npm run preview
```

Publicar `dist/` en un hosting estático. GitHub Pages necesita desplegar el resultado de la compilación, no los archivos fuente de main.

## Configuración

`src/config.js`: WhatsApp `56972626938` y mensajes. `src/activities.js`: catálogo e ilustraciones. Los panoramas son ejemplos. Los favoritos se guardan en el mismo navegador mediante localStorage. Las consultas abren WhatsApp, pero no reservan cupos ni envían mensajes automáticamente. No hay base de datos compartida. El número es visible públicamente.
