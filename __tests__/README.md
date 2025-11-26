# Sistema de Pruebas - CodeFlix Aventura

Este documento explica cómo ejecutar y entender las pruebas del proyecto.

## Tipos de Pruebas

### 1. Pruebas Unitarias (`__tests__/unit/`)

Verifican funciones individuales de forma aislada.

**Archivo:** `movie-utils.test.ts`

**Funciones probadas:**
- `getMovieById()` - Obtener película por ID
- `searchMovies()` - Buscar películas por texto
- `sortMovies()` - Ordenar películas por diferentes criterios
- `getTopRatedMovies()` - Obtener mejores películas
- `getMoviesByYear()` - Filtrar películas por año
- `isValidEmail()` - Validar formato de email
- `validateContactForm()` - Validar formulario completo
- `formatDuration()` - Formatear duración de película
- `getUniqueYears()` - Obtener años únicos

### 2. Pruebas de Integración (`__tests__/integration/`)

Verifican que múltiples componentes trabajen juntos correctamente.

**Archivos:**
- `movie-catalog.test.tsx` - Catálogo con búsqueda y filtros
- `contact-form.test.tsx` - Formulario con validación

**Aspectos probados:**
- Renderizado de componentes
- Interacción entre búsqueda y lista
- Estados de carga
- Validación de formularios

### 3. Pruebas Funcionales (`__tests__/functional/`)

Verifican flujos completos de usuario de principio a fin.

**Archivo:** `user-flows.test.ts`

**Flujos probados:**
- Usuario busca una película específica
- Usuario ordena películas por calificación
- Usuario combina filtros y búsqueda
- Usuario envía formulario de contacto
- Usuario navega por el catálogo

## Comandos de Ejecución

\`\`\`bash
# Instalar dependencias (primera vez)
npm install

# Ejecutar TODAS las pruebas
npm test

# Ejecutar pruebas en modo watch (desarrollo)
npm run test:watch

# Ejecutar solo pruebas unitarias
npm run test:unit

# Ejecutar solo pruebas de integración
npm run test:integration

# Ejecutar solo pruebas funcionales
npm run test:functional

# Ejecutar pruebas con reporte de cobertura
npm run test:coverage
\`\`\`

## Estructura de Archivos

\`\`\`
__tests__/
├── unit/
│   └── movie-utils.test.ts      # Pruebas unitarias
├── integration/
│   ├── movie-catalog.test.tsx   # Pruebas del catálogo
│   └── contact-form.test.tsx    # Pruebas del formulario
├── functional/
│   └── user-flows.test.tsx      # Pruebas de flujos
└── README.md                    # Esta documentación

lib/
├── movies.ts                    # Datos de películas
├── movie-utils.ts               # Funciones utilitarias
└── test-utils.tsx               # Utilidades de testing

jest.config.js                   # Configuración de Jest
jest.setup.js                    # Setup global de tests
\`\`\`

## Interpretación de Resultados

### Salida Exitosa
\`\`\`
PASS  __tests__/unit/movie-utils.test.ts
PASS  __tests__/integration/movie-catalog.test.tsx
PASS  __tests__/integration/contact-form.test.tsx
PASS  __tests__/functional/user-flows.test.tsx

Test Suites: 4 passed, 4 total
Tests:       45 passed, 45 total
\`\`\`

### Reporte de Cobertura
\`\`\`
----------------------|---------|----------|---------|---------|
File                  | % Stmts | % Branch | % Funcs | % Lines |
----------------------|---------|----------|---------|---------|
lib/movie-utils.ts    |   100   |    95    |   100   |   100   |
lib/movies.ts         |   100   |   100    |   100   |   100   |
----------------------|---------|----------|---------|---------|
\`\`\`

## Criterios de Aceptación

Para que el proyecto apruebe las pruebas:

1. **Cobertura mínima:** 70% en todas las métricas
2. **Todas las pruebas pasan:** 0 fallos
3. **Sin errores de linting**

## Agregar Nuevas Pruebas

### Prueba Unitaria
\`\`\`typescript
// __tests__/unit/mi-funcion.test.ts
describe('miFuncion', () => {
  it('debe hacer algo específico', () => {
    const resultado = miFuncion(input)
    expect(resultado).toBe(expected)
  })
})
\`\`\`

### Prueba de Integración
\`\`\`typescript
// __tests__/integration/mi-componente.test.tsx
import { render, screen } from '@/lib/test-utils'
import MiComponente from '@/components/mi-componente'

describe('MiComponente', () => {
  it('debe renderizar correctamente', () => {
    render(<MiComponente />)
    expect(screen.getByText('Texto esperado')).toBeInTheDocument()
  })
})
\`\`\`

## Para el Proyecto de Ingeniería de Software

Este sistema de pruebas cumple con los requisitos del curso:

- ✅ **Pruebas Unitarias:** Funciones aisladas
- ✅ **Pruebas de Integración:** Componentes interactuando
- ✅ **Pruebas Funcionales:** Flujos de usuario completos
- ✅ **Documentación:** Este archivo README
- ✅ **Cobertura:** Reporte automático con `npm run test:coverage`

## Recursos Adicionales

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
