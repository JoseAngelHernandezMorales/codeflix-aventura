# CodeFlix - Aventura 🎬🌿

Sitio web de películas de aventura desarrollado como proyecto final del curso de Ingeniería de Software.

## 🎯 Descripción del Proyecto

CodeFlix - Aventura es una plataforma web temática dedicada al género de aventura cinematográfica. El proyecto aplica metodologías ágiles y buenas prácticas de ingeniería de software para crear una experiencia de usuario moderna y funcional.

**Equipo:** 5 integrantes  
**Color del equipo:** Verde (Emerald)  
**Género asignado:** Aventura

## ✨ Funcionalidades Implementadas

### Requisitos Funcionales Cumplidos ✅

1. **Página Principal Responsive**
   - Hero section con slider automático de películas destacadas
   - Diseño adaptable a todos los dispositivos (mobile, tablet, desktop)
   - Navegación fluida con scroll suave

2. **Catálogo de Películas**
   - Grid responsive con 12 películas de aventura
   - Tarjetas interactivas con efectos hover
   - Información detallada: título, año, calificación, duración

3. **Ficha de Detalle**
   - Página individual para cada película (`/movie/[id]`)
   - Información completa: sinopsis, director, reparto
   - Hero banner cinematográfico
   - Botones de acción (Ver, Agregar a lista, Compartir)

4. **Sistema de Búsqueda y Filtrado**
   - Búsqueda en tiempo real por título
   - Filtrado por categoría (Acción, Fantasía, Ciencia Ficción, Comedia)
   - Ordenamiento por título, año o calificación
   - Contador de resultados

5. **Formulario de Contacto/Recomendaciones**
   - Campos validados (nombre, email, mensaje)
   - Feedback visual con toast notifications
   - Diseño accesible con iconos descriptivos

### Características Adicionales 🚀

- **Branding CodeFlix:** Logo y marca presentes en toda la aplicación
- **Color Verde:** Tema completo con paleta verde emerald (#10b981)
- **Animaciones:** Transiciones suaves y efectos visuales profesionales
- **Accesibilidad:** Etiquetas ARIA, navegación por teclado, contraste adecuado
- **SEO:** Metadata optimizada, estructura semántica HTML5

## 🛠️ Tecnologías Utilizadas

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Componentes UI:** shadcn/ui
- **Iconos:** Lucide React
- **Fuentes:** Geist Sans & Geist Mono

## 📁 Estructura del Proyecto

\`\`\`
codeflix-aventura/
├── app/
│   ├── layout.tsx          # Layout principal con metadata
│   ├── page.tsx            # Página de inicio
│   ├── globals.css         # Estilos globales y tema
│   └── movie/
│       └── [id]/
│           └── page.tsx    # Página de detalle de película
├── components/
│   ├── ui/                 # Componentes base de shadcn/ui
│   ├── header.tsx          # Navegación principal
│   ├── hero.tsx            # Hero section con slider
│   ├── featured-movies.tsx # Películas destacadas
│   ├── movie-catalog.tsx   # Catálogo con búsqueda/filtros
│   ├── about-section.tsx   # Sección sobre nosotros
│   ├── contact-form.tsx    # Formulario de contacto
│   └── footer.tsx          # Footer con enlaces
├── lib/
│   └── utils.ts            # Utilidades (cn function)
└── README.md               # Este archivo
\`\`\`

## 🚀 Instalación y Ejecución

### Opción 1: Usando shadcn CLI (Recomendado)

\`\`\`bash
npx shadcn@latest init
\`\`\`

Sigue las instrucciones y selecciona el proyecto CodeFlix.

### Opción 2: Instalación Manual

\`\`\`bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir en el navegador
# http://localhost:3000
\`\`\`

### Opción 3: Desplegar en Vercel

1. Haz clic en el botón "Publish" en la interfaz de v0
2. Conecta tu cuenta de Vercel
3. El sitio se desplegará automáticamente

## 👥 División del Trabajo en Equipo

### Sugerencia de Distribución en Trello

**Sprint 1: Fundamentos (Semana 1-2)**

**Integrante 1: Documentación y Requisitos**
- [ ] Crear documento de requisitos funcionales y no funcionales
- [ ] Elaborar User Stories en el backlog
- [ ] Documentar casos de uso

**Integrante 2: Diseño UML**
- [ ] Diagrama de casos de uso
- [ ] Diagrama de clases
- [ ] Diagrama de secuencia

**Integrante 3: Diseño UI/UX**
- [ ] Wireframes de todas las páginas
- [ ] Paleta de colores y tipografía
- [ ] Diseño de arquitectura del sitio

**Integrante 4: Configuración del Proyecto**
- [ ] Setup inicial de Next.js
- [ ] Configuración de Tailwind CSS
- [ ] Estructura de carpetas y archivos base
- [ ] Configuración de GitHub (ramas, .gitignore)

**Integrante 5: Componentes Base**
- [ ] Header y navegación
- [ ] Footer
- [ ] Componentes UI reutilizables

---

**Sprint 2: Desarrollo Core (Semana 2-3)**

**Integrante 1: Hero y Página Principal**
- [ ] Implementar Hero section con slider
- [ ] Integrar todos los componentes en page.tsx
- [ ] Responsive design

**Integrante 2: Catálogo de Películas**
- [ ] Grid de películas
- [ ] Sistema de búsqueda
- [ ] Filtros y ordenamiento

**Integrante 3: Páginas de Detalle**
- [ ] Routing dinámico `/movie/[id]`
- [ ] Layout de detalle de película
- [ ] Integración de datos

**Integrante 4: Sección About y Contacto**
- [ ] Componente AboutSection
- [ ] Formulario de contacto funcional
- [ ] Validaciones y feedback

**Integrante 5: Estilos y Animaciones**
- [ ] Tema de colores verde
- [ ] Animaciones y transiciones
- [ ] Efectos hover y interacciones

---

**Sprint 3: Pruebas y Documentación (Semana 3-4)**

**Integrante 1: Pruebas de Funcionalidad**
- [ ] Testing de búsqueda y filtros
- [ ] Testing de formularios
- [ ] Testing de navegación

**Integrante 2: Pruebas de Responsive**
- [ ] Testing en móviles
- [ ] Testing en tablets
- [ ] Testing en desktop

**Integrante 3: Documentación Técnica**
- [ ] README completo
- [ ] Comentarios en código
- [ ] Guía de instalación

**Integrante 4: Presentación**
- [ ] Slides de presentación
- [ ] Demo en vivo
- [ ] Video demostrativo

**Integrante 5: GitHub y Deployment**
- [ ] Organizar commits y ramas
- [ ] Merge final
- [ ] Deploy en Vercel
- [ ] Documentación de deployment

## 📊 Criterios de Evaluación

| Criterio | Peso | Estado |
|----------|------|--------|
| Metodologías ágiles y documentación | 20% | ✅ |
| UML y diseño arquitectónico | 20% | ⏳ |
| Implementación y calidad del código | 25% | ✅ |
| Pruebas y validación | 10% | ⏳ |
| Presentación y defensa técnica | 10% | ⏳ |
| Cumplimiento de funcionalidades | 15% | ✅ |

## 🎨 Paleta de Colores

\`\`\`css
/* Verde Principal (Aventura) */
--color-primary: #10b981        /* Emerald 500 */
--color-primary-dark: #059669   /* Emerald 600 */
--color-primary-light: #34d399  /* Emerald 400 */

/* Acento */
--color-accent: #fbbf24         /* Amber 400 */

/* Neutrales */
--color-background: #0a0a0a     /* Negro profundo */
--color-foreground: #fafafa     /* Blanco suave */
--color-card: #141414           /* Gris oscuro */
--color-muted: #262626          /* Gris medio */
\`\`\`

## 📝 Notas para el Equipo

### Buenas Prácticas Implementadas

1. **Código Limpio:**
   - Nombres descriptivos de variables y funciones
   - Componentes pequeños y reutilizables
   - Separación de responsabilidades

2. **Git Workflow:**
   - Commits descriptivos y frecuentes
   - Ramas por feature (`feature/nombre-feature`)
   - Pull requests con revisión de código

3. **Responsive Design:**
   - Mobile-first approach
   - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

4. **Accesibilidad:**
   - Etiquetas semánticas HTML5
   - Atributos ARIA donde sea necesario
   - Contraste de colores adecuado (WCAG AA)

### Próximos Pasos

1. **Completar Documentación UML**
   - Diagramas de casos de uso
   - Diagramas de clases
   - Diagramas de secuencia

2. **Implementar Pruebas**
   - Pruebas unitarias con Jest
   - Pruebas de integración
   - Pruebas E2E con Playwright

3. **Preparar Presentación**
   - Demo en vivo del sitio
   - Explicación de arquitectura
   - Mostrar proceso de desarrollo ágil

## 🤝 Contribuciones

Cada integrante del equipo debe:
1. Crear su rama desde `main`: `git checkout -b feature/mi-feature`
2. Hacer commits frecuentes con mensajes descriptivos
3. Hacer push de su rama: `git push origin feature/mi-feature`
4. Crear un Pull Request para revisión
5. Después de aprobación, hacer merge a `main`

## 📞 Contacto del Equipo

**Proyecto:** CodeFlix - Aventura  
**Curso:** Ingeniería de Software  
**Profesor:** Rey Rutiaga R.  
**Equipo:** Verde (5 integrantes)

---

**Parte de la familia CodeFlix** 🎬

¡Hecho con ❤️ por el Equipo Verde!
