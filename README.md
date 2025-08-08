 Tour Reservation Management System

 Descripción
Aplicación web para la gestión de clientes, tours y reservas de una agencia turística.  
Incluye:
- Módulo de autenticación (Registro/Login).
- Módulo CRUD de Clientes.
- Módulo CRUD de Tours.
- Módulo CRUD de Reservas.

 Tecnologías utilizadas
- **Frontend**: React, Axios, React Router DOM.
- **Backend**: Node.js, Express, Mongoose.
- **Base de datos**: MongoDB Atlas (o local).
- **Autenticación**: JSON Web Tokens (JWT).
- **Estilos**: CSS simple.

---

 Estructura del proyecto

our-app/
backend/
models/ # Modelos Mongoose
routes/ # Rutas API (auth, customers, tours, reservations)
server.js # Servidor Express
.env # Variables de entorno
frontend/
src/
pages/ # Páginas (Login, Register, CRUDs)
components/ # Componentes (NavBar, etc.)
api.js # Configuración Axios
App.js
index.js
.env # URL del backend
README.md

---

 Instalación y ejecución

### 1. Clonar el repositorio

git clone https://github.com/AnGuiRiNo17/tour-app.git
cd tour-app

2. Configuración del backend

cd backend
npm install
Crea archivo .env:


PORT=5000
MONGODB_URI=TU_URI_DE_MONGODB
JWT_SECRET=una_clave_secreta_segura
Ejecutar backend:


npm run dev
3. Configuración del frontend
En otra terminal:


cd frontend
npm install
Crea archivo .env:


REACT_APP_API_URL=http://localhost:5000
Ejecutar frontend:


npm start

Pruebas rápidas
Registrar usuario:

bash
Copiar
Editar
POST /api/auth/register
{
  "name": "Admin",
  "email": "admin@a.com",
  "password": "123456"
}
Login:

bash
Copiar
Editar
POST /api/auth/login
{
  "email": "admin@a.com",
  "password": "123456"
}
