# Promeninos

Sitio web estático de cuidado de mascotas (pet sitting), basado en plantilla HTML/CSS/JS con Bootstrap.

## Cómo inicializar el proyecto

Requisitos: **Node.js** (v18 o superior). [Descargar Node.js](https://nodejs.org/)

1. **Clonar el repositorio** (si aún no lo tienes):
   ```bash
   git clone git@github-20candy:20Candy/Promeninos.git
   cd Promeninos
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Arrancar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   Se abrirá un servidor local (por ejemplo `http://localhost:5173`). Abre esa URL en el navegador para ver el sitio. Los cambios en HTML/CSS/JS se reflejan al guardar.

4. **Otros comandos**:
   - `npm run build` — genera una versión optimizada en la carpeta `dist/` para subir a un hosting.
   - `npm run preview` — sirve la carpeta `dist/` localmente para probar el build.

## Estructura del proyecto

- `index.html` — Página principal
- `about.html`, `blog.html`, `contact.html`, `gallery.html`, `pricing.html`, `services.html`, `vet.html` — Resto de páginas
- `css/` — Estilos (Bootstrap, animaciones, tema)
- `js/` — Scripts (jQuery, Bootstrap, componentes)
- `scss/` — Fuentes SCSS (opcional, para compilar con Prepros u otra herramienta)
- `images/`, `fonts/` — Recursos estáticos

## Licencia

Plantilla base: [Colorlib](https://colorlib.com/wp/templates/). Ver `readme.txt` para términos de la plantilla.
