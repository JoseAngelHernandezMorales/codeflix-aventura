# Guía Completa de Pruebas en Ubuntu

## Requisitos Previos

### 1. Instalar Node.js en Ubuntu

\`\`\`bash
# Actualizar repositorios
sudo apt update

# Instalar curl si no lo tienes
sudo apt install curl

# Instalar Node.js 20 LTS usando NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verificar instalación
node --version    # Debe mostrar v20.x.x
npm --version     # Debe mostrar 10.x.x
\`\`\`

### 2. Instalar Git (si no lo tienes)

\`\`\`bash
sudo apt install git
git --version
\`\`\`

---

## Configuración Inicial del Proyecto

### Paso 1: Clonar el repositorio

\`\`\`bash
# Navegar a tu carpeta de proyectos
cd ~/Documentos

# Clonar el repositorio (reemplaza con tu URL)
git clone https://github.com/tu-usuario/codeflix-aventura.git

# Entrar al proyecto
cd codeflix-aventura
\`\`\`

### Paso 2: Instalar dependencias

\`\`\`bash
# Instalar todas las dependencias del proyecto
npm install

# Esto instalará:
# - Next.js (framework)
# - React y React DOM
# - Jest (framework de pruebas)
# - React Testing Library
# - Y todas las demás dependencias
\`\`\`

---

## Ejecutar Pruebas

### Ejecutar TODAS las pruebas

\`\`\`bash
npm test
\`\`\`

**Salida esperada:**
\`\`\`
PASS  __tests__/unit/movie-utils.test.ts
PASS  __tests__/integration/movie-catalog.test.tsx
PASS  __tests__/integration/contact-form.test.tsx
PASS  __tests__/functional/user-flows.test.tsx

Test Suites: 4 passed, 4 total
Tests:       45 passed, 45 total
Snapshots:   0 total
Time:        5.234 s
\`\`\`

---

### Ejecutar pruebas por TIPO

#### Pruebas Unitarias
\`\`\`bash
npm run test:unit
\`\`\`
- Prueban funciones individuales aisladas
- Son las más rápidas
- Ejemplo: filtrar películas, ordenar por año, validar formularios

#### Pruebas de Integración
\`\`\`bash
npm run test:integration
\`\`\`
- Prueban cómo funcionan varios componentes juntos
- Ejemplo: catálogo con búsqueda, formulario con validación

#### Pruebas Funcionales
\`\`\`bash
npm run test:functional
\`\`\`
- Prueban flujos completos de usuario
- Ejemplo: usuario busca película → la encuentra → ve detalles

---

### Ejecutar pruebas con COBERTURA

\`\`\`bash
npm run test:coverage
\`\`\`

**Esto genera un reporte mostrando:**
- Qué porcentaje del código está cubierto por pruebas
- Qué líneas no tienen pruebas
- Qué funciones no están probadas

**Salida esperada:**
\`\`\`
----------------------|---------|----------|---------|---------|
File                  | % Stmts | % Branch | % Funcs | % Lines |
----------------------|---------|----------|---------|---------|
All files             |   85.32 |    78.45 |   90.12 |   85.32 |
 lib/movie-utils.ts   |   100   |    100   |   100   |   100   |
 lib/movies.ts        |   100   |    100   |   100   |   100   |
 components/...       |   75.5  |    65.3  |   80.0  |   75.5  |
----------------------|---------|----------|---------|---------|
\`\`\`

**Ver reporte visual en navegador:**
\`\`\`bash
# Abre el reporte HTML generado
xdg-open coverage/lcov-report/index.html
\`\`\`

---

### Ejecutar pruebas en modo WATCH

\`\`\`bash
npm run test:watch
\`\`\`

- Las pruebas se re-ejecutan automáticamente cuando guardas cambios
- Muy útil durante el desarrollo
- Presiona `q` para salir

**Opciones en modo watch:**
\`\`\`
Watch Usage
 › Press a to run all tests.
 › Press f to run only failed tests.
 › Press o to only run tests related to changed files.
 › Press p to filter by a filename regex pattern.
 › Press t to filter by a test name regex pattern.
 › Press q to quit watch mode.
\`\`\`

---

### Ejecutar UNA prueba específica

\`\`\`bash
# Por nombre de archivo
npm test -- movie-utils

# Por nombre de prueba
npm test -- -t "debe filtrar películas por búsqueda"

# Archivo específico completo
npm test -- __tests__/unit/movie-utils.test.ts
\`\`\`

---

## Entender los Resultados

### Prueba Exitosa (PASS)
\`\`\`
✓ debe filtrar películas por búsqueda (15 ms)
✓ debe ordenar películas por año descendente (8 ms)
\`\`\`

### Prueba Fallida (FAIL)
\`\`\`
✕ debe filtrar películas por búsqueda (23 ms)

  Expected: 3
  Received: 0

  at Object.<anonymous> (__tests__/unit/movie-utils.test.ts:25:10)
\`\`\`

**Cómo interpretar errores:**
- `Expected`: Lo que la prueba esperaba
- `Received`: Lo que realmente obtuvo
- La línea del archivo donde falló

---

## Estructura de las Pruebas

\`\`\`
__tests__/
├── unit/                    # Pruebas unitarias
│   └── movie-utils.test.ts  # Pruebas de funciones puras
├── integration/             # Pruebas de integración
│   ├── movie-catalog.test.tsx
│   └── contact-form.test.tsx
├── functional/              # Pruebas funcionales/E2E
│   └── user-flows.test.tsx
└── README.md               # Documentación de pruebas
\`\`\`

---

## Comandos Útiles de Terminal

\`\`\`bash
# Limpiar caché de Jest
npm test -- --clearCache

# Ver pruebas en verbose
npm test -- --verbose

# Ejecutar pruebas sin caché
npm test -- --no-cache

# Ver ayuda de Jest
npx jest --help
\`\`\`

---

## Flujo de Trabajo Recomendado

### Para desarrollo diario:
\`\`\`bash
# 1. Abrir terminal en el proyecto
cd ~/Documentos/codeflix-aventura

# 2. Iniciar modo watch
npm run test:watch

# 3. En otra terminal, iniciar el servidor de desarrollo
npm run dev

# 4. Desarrollar y ver pruebas ejecutarse automáticamente
\`\`\`

### Antes de hacer commit:
\`\`\`bash
# Ejecutar todas las pruebas
npm test

# Si pasan, hacer commit
git add .
git commit -m "feat: nueva funcionalidad"
git push
\`\`\`

### Antes de hacer pull request:
\`\`\`bash
# Ejecutar pruebas con cobertura
npm run test:coverage

# Verificar que el build funciona
npm run build

# Si todo pasa, crear el PR
\`\`\`

---

## Solución de Problemas Comunes

### Error: "Cannot find module"
\`\`\`bash
# Reinstalar dependencias
rm -rf node_modules
npm install
\`\`\`

### Error: "Jest encountered unexpected token"
\`\`\`bash
# Limpiar caché
npm test -- --clearCache
\`\`\`

### Pruebas muy lentas
\`\`\`bash
# Ejecutar en paralelo
npm test -- --maxWorkers=4
\`\`\`

### Error de permisos
\`\`\`bash
# Dar permisos de ejecución
chmod +x node_modules/.bin/jest
