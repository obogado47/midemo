# Genio47 - ABM Productos

Demo lista para GitHub y Hostinger: Node.js + TypeScript + Express + MySQL.

## Campos
ID, nombre, descripción, código único, costo, precio y stock.

## Local
1. Instalar Node.js 20+ y MySQL/MariaDB.
2. Crear una BD e importar `database/schema.sql`.
3. Copiar `.env.example` a `.env` y ajustar credenciales.
4. Ejecutar `npm install`.
5. Ejecutar `npm run dev`.
6. Abrir `http://localhost:3000`.

## GitHub
No subir `.env`. El `.gitignore` ya lo excluye.

## Hostinger Business/Cloud
1. Crear una base MySQL desde Websites > Manage site > Databases.
2. Importar `database/schema.sql` con phpMyAdmin.
3. Crear Web App e importar este repositorio desde GitHub.
4. Build command: `npm run build`.
5. Start command: `npm start`.
6. Agregar variables de entorno: DB_HOST=127.0.0.1, DB_PORT=3306 y las credenciales reales DB_USER, DB_PASSWORD, DB_NAME.
7. Reiniciar/redeploy de la Web App.
8. Conectar el dominio o subdominio deseado, ej. `productos.genio47.com`.

## API
- GET /api/productos
- GET /api/productos/:id
- POST /api/productos
- PUT /api/productos/:id
- DELETE /api/productos/:id
- GET /api/health
