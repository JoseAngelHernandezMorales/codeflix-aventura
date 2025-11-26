# Estructura Completa del Proyecto CodeFlix - Aventura

## Vista General de Carpetas

\`\`\`
codeflix-aventura/
│
├── .github/                          # Configuración de GitHub
│   └── workflows/                    # Pipelines de CI/CD
│       ├── ci.yml                    # Pipeline principal de pruebas
│       ├── deploy-preview.yml        # Preview en Pull Requests
│       └── release.yml               # Releases de versiones
│
├── __tests__/                        # Carpeta de pruebas
│   ├── unit/                         # Pruebas unitarias
│   │   └── movie-utils.test.ts       # Pruebas de funciones de películas
│   ├── integration/                  # Pruebas de integración
│   │   ├── movie-catalog.test.tsx    # Pruebas del catálogo
│   │   └── contact-form.test.tsx     # Pruebas del formulario
│   ├── functional/                   # Pruebas funcionales
│   │   └── user-flows.test.tsx       # Pruebas de flujos de usuario
│   └── README.md                     # Documentación de pruebas
│
├── app/                              # Aplicación Next.js (App Router)
│   ├── movie/                        # Ruta dinámica de películas
│   │   └── [id]/                     # Parámetro dinámico
│   │       └── page.tsx              # Página de detalle de película
│   ├── globals.css                   # Estilos globales y tema
│   ├── layout.tsx                    # Layout principal (favicon, fuentes)
│   └── page.tsx                      # Página principal (home)
│
├── components/                       # Componentes React
│   ├── ui/                           # Componentes de UI (shadcn)
│   │   ├── button.tsx                # Botones
│   │   ├── card.tsx                  # Tarjetas
│   │   ├── input.tsx                 # Inputs
│   │   ├── badge.tsx                 # Badges
│   │   ├── textarea.tsx              # Áreas de texto
│   │   └── ...                       # Otros componentes UI
│   ├── header.tsx                    # Navegación principal
│   ├── hero.tsx                      # Sección hero de inicio
│   ├── featured-movies.tsx           # Películas destacadas
│   ├── movie-catalog.tsx             # Catálogo con filtros
│   ├── about-section.tsx             # Sección "Sobre Nosotros"
│   ├── contact-form.tsx              # Formulario de contacto
│   └── footer.tsx                    # Pie de página
│
├── lib/                              # Utilidades y datos
│   ├── movies.ts                     # Base de datos de películas
│   ├── movie-utils.ts                # Funciones de utilidad (filtros, búsqueda)
│   ├── test-utils.tsx                # Utilidades para pruebas
│   └── utils.ts                      # Utilidades generales (cn)
│
├── public/                           # Archivos estáticos
│   ├── logo.png                      # Logo "Cine Aventura"
│   └── favicon.png                   # Favicon del navegador
│
├── .gitignore                        # Archivos ignorados por Git
├── jest.config.js                    # Configuración de Jest
├── jest.setup.js                     # Setup de pruebas
├── next.config.mjs                   # Configuración de Next.js
├── package.json                      # Dependencias y scripts
├── tsconfig.json                     # Configuración de TypeScript
├── README.md                         # Documentación del proyecto
├── TRELLO_GUIDE.md                   # Guía para dividir trabajo en Trello
├── GUIA_PRUEBAS_UBUNTU.md            # Guía de pruebas en Ubuntu
├── GUIA_GITHUB_PIPELINES.md          # Guía de GitHub y pipelines
└── ESTRUCTURA_PROYECTO.md            # Este archivo
\`\`\`

---

## Descripción de Cada Carpeta

### `.github/workflows/`
Contiene los pipelines de CI/CD que se ejecutan automáticamente en GitHub:
- **ci.yml**: Se ejecuta en cada push/PR, corre las pruebas
- **deploy-preview.yml**: Genera preview en Vercel para cada PR
- **release.yml**: Crea releases cuando se hace un tag de versión

### `__tests__/`
Organización de pruebas por tipo:
\`\`\`
__tests__/
├── unit/           → Pruebas de funciones individuales
├── integration/    → Pruebas de componentes completos
└── functional/     → Pruebas de flujos de usuario
\`\`\`

### `app/`
Estructura de rutas de Next.js 15 (App Router):
\`\`\`
app/
├── page.tsx           → http://localhost:3000/
├── layout.tsx         → Envuelve todas las páginas
├── globals.css        → Estilos de toda la app
└── movie/[id]/
    └── page.tsx       → http://localhost:3000/movie/1
                         http://localhost:3000/movie/2
                         etc.
\`\`\`

### `components/`
Componentes organizados por función:
\`\`\`
components/
├── ui/                → Componentes base reutilizables (botones, cards)
├── header.tsx         → Navegación (se usa en todas las páginas)
├── hero.tsx           → Solo en página principal
├── featured-movies.tsx → Solo en página principal
├── movie-catalog.tsx  → Solo en página principal
├── contact-form.tsx   → Solo en página principal
└── footer.tsx         → Se usa en todas las páginas
\`\`\`

### `lib/`
Lógica de negocio separada de la UI:
\`\`\`
lib/
├── movies.ts          → Datos de las 12 películas (título, sinopsis, trailer, etc.)
├── movie-utils.ts     → Funciones: filtrar, buscar, ordenar películas
├── test-utils.tsx     → Helpers para ejecutar pruebas
└── utils.ts           → Función cn() para clases de Tailwind
\`\`\`

### `public/`
Archivos servidos directamente:
\`\`\`
public/
├── logo.png           → Accesible en: /logo.png
└── favicon.png        → Icono de la pestaña del navegador
\`\`\`

---

## Cómo Ver la Estructura en Ubuntu

### Comando `tree`
\`\`\`bash
# Instalar tree si no lo tienes
sudo apt install tree

# Ver estructura completa
tree -L 3

# Ver solo carpetas
tree -d

# Ignorar node_modules
tree -I 'node_modules'

# Guardar en archivo
tree -I 'node_modules' > estructura.txt
\`\`\`

### Comando `ls`
\`\`\`bash
# Ver carpetas principales
ls -la

# Ver contenido de app/
ls -la app/

# Ver contenido de components/
ls -la components/

# Ver contenido de __tests__/
ls -la __tests__/
\`\`\`

### En Visual Studio Code
1. Abre el proyecto con `code .`
2. En el panel izquierdo verás el explorador de archivos
3. Haz clic en las flechas para expandir carpetas

---

## Flujo de Archivos

\`\`\`
Usuario visita la página
         │
         ▼
    app/layout.tsx          ← Define fuentes, favicon, estructura base
         │
         ▼
    app/page.tsx            ← Página principal
         │
         ├──► components/header.tsx
         ├──► components/hero.tsx
         ├──► components/featured-movies.tsx
         ├──► components/movie-catalog.tsx ◄── lib/movies.ts (datos)
         ├──► components/about-section.tsx
         ├──► components/contact-form.tsx
         └──► components/footer.tsx
         
Usuario hace clic en película
         │
         ▼
    app/movie/[id]/page.tsx ← Detalle de película
         │
         ├──► lib/movies.ts (busca película por ID)
         ├──► components/header.tsx
         └──► components/footer.tsx
\`\`\`

---

## Archivos de Configuración

| Archivo | Propósito |
|---------|-----------|
| `package.json` | Dependencias npm y scripts |
| `tsconfig.json` | Configuración de TypeScript |
| `next.config.mjs` | Configuración de Next.js |
| `jest.config.js` | Configuración de pruebas |
| `jest.setup.js` | Setup inicial de pruebas |
| `.gitignore` | Archivos que Git ignora |

---

## Scripts Disponibles

\`\`\`bash
# Desarrollo
npm run dev              # Inicia servidor en localhost:3000

# Producción
npm run build            # Compila para producción
npm run start            # Inicia servidor de producción

# Pruebas
npm test                 # Ejecuta todas las pruebas
npm run test:unit        # Solo pruebas unitarias
npm run test:integration # Solo pruebas de integración
npm run test:functional  # Solo pruebas funcionales
npm run test:coverage    # Reporte de cobertura
npm run test:watch       # Modo watch (desarrollo)

# Calidad de código
npm run lint             # Revisa errores de código
\`\`\`

---

## Para Tu Equipo de 5 Integrantes

Cada integrante puede trabajar en diferentes carpetas:

| Integrante | Archivos Principales |
|------------|---------------------|
| **Integrante 1** | `components/header.tsx`, `components/hero.tsx` |
| **Integrante 2** | `components/movie-catalog.tsx`, `lib/movie-utils.ts` |
| **Integrante 3** | `app/movie/[id]/page.tsx`, `lib/movies.ts` |
| **Integrante 4** | `components/contact-form.tsx`, `components/about-section.tsx` |
| **Integrante 5** | `__tests__/`, documentación, pipelines |

Cada uno trabaja en su rama:
\`\`\`bash
git checkout -b feature/header-hero        # Integrante 1
git checkout -b feature/catalogo           # Integrante 2
git checkout -b feature/detalle-pelicula   # Integrante 3
git checkout -b feature/contacto           # Integrante 4
git checkout -b feature/pruebas            # Integrante 5
