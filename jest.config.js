const nextJest = require("next/jest")

const createJestConfig = nextJest({
  // Proporciona la ruta a tu aplicación Next.js
  dir: "./",
})

// Configuración personalizada de Jest
const customJestConfig = {
  // Directorio de setup que se ejecuta antes de cada test
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],

  // Ambiente de testing
  testEnvironment: "jsdom",

  // Módulos que Jest debe transformar
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },

  // Patrones para encontrar archivos de test
  testMatch: ["**/__tests__/**/*.(test|spec).(ts|tsx|js|jsx)"],

  // Archivos a ignorar
  testPathIgnorePatterns: ["<rootDir>/node_modules/", "<rootDir>/.next/"],

  // Cobertura de código
  collectCoverageFrom: [
    "lib/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
    "app/**/*.{ts,tsx}",
    "!**/*.d.ts",
    "!**/node_modules/**",
  ],

  // Umbral mínimo de cobertura
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
}

module.exports = createJestConfig(customJestConfig)
