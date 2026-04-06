# Trabajo Práctico N.° 2 - Comunidad Wattpad (Gestor de Recomendaciones)

**Materia:** Taller de Lenguajes de Programación III (React Native)  
**Alumno:** [Tu Nombre]  
**Temática:** Gestor de libros de Wattpad con comunidad de recomendación.

Este proyecto es una aplicación **Fullstack** moderna, inspirada estéticamente en Wattpad. Está dividida en dos módulos:
- `backend`: Una API REST construida con **Node.js** y **Express** (patrón MVC y ES Modules), que incluye manejo de sesiones en memoria.
- `frontend`: Una Single Page Application generada con **React.js**, **Vite** y **TailwindCSS v3** (Glassmorphism & Wattpad-Themes).

Cualquier usuario puede registrarse y compartir reseñas de libros, las cuales aparecerán de inmediato en el feed global de toda la comunidad.

---

## 🚀 Requisitos Previos

- Tener instalado [Node.js](https://nodejs.org/es/).

## ⚙️ 1. Ejecutar el Backend (Node.js + Express)

El backend expone la API RESTful (Rutas `/api/auth` y `/api/books`) en el puerto **3000**.

1. Abre una terminal.
2. Navega a la carpeta del backend:
   ```bash
   cd tp2-fullstack/backend
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Inicia el servidor:
   ```bash
   node index.js
   ```

---

## 🎨 2. Ejecutar el Frontend (React.js + Vite)

El frontend contiene la interfaz de usuario en React que consume la API del puerto 3000.

1. Abre otra terminal independiente a la del backend.
2. Navega a la carpeta del frontend:
   ```bash
   cd tp2-fullstack/frontend
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Inicia el servidor de desarrollo de Vite:
   ```bash
   npm run dev
   ```

## ✔️ Funcionalidades implementadas:
- Autenticación: Sistema de inicio de sesión y registro de usuarios lectores.
- Feed Global: Todas las recomendaciones de libros convergen en una cartelera pública que todos los usuarios leen.
- CRUD Completo: Puedes agregar un libro, leer los que existen, editar tu propia recomendación o eliminarla si ya no te gusta. Protegido a nivel Backend para que no toques los libros de los demás.
- Diseño interactivo enfocado en colores naranjas, cálidos, inspirados en la marca de Wattpad Originals.
