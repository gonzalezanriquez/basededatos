# Laboratorio SQL Escolar Editable

Frontend educativo para practicar SQL en el navegador y subirlo a Vercel.

## Qué permite

- Ejecutar consultas `SELECT` desde un editor superior.
- Ver el resultado de la consulta inmediatamente debajo del editor.
- Crear tablas nuevas desde formulario.
- Cambiar el nombre de tablas existentes.
- Agregar, editar y eliminar registros.
- Ver la estructura completa de la base al final de la página.
- Guardar cambios en `localStorage` del navegador.
- Reiniciar la base para volver al estado inicial.

## Tecnologías

- HTML, CSS y JavaScript.
- Vite para desarrollo y build.
- SQL.js para ejecutar SQLite en el navegador.
- No requiere backend ni servidor de base de datos.

## Probar localmente

```bash
npm install
npm run dev
```

## Subir a Vercel

```bash
npm install
npm run build
vercel --prod
```

También se puede importar el proyecto desde GitHub en Vercel.

## Archivo principal

Toda la lógica está en:

```text
index.html
```

Para modificar las bases iniciales, buscá el objeto:

```js
const bases = { ... }
```

Ahí podés cambiar tablas, registros y consultas de ejemplo.
