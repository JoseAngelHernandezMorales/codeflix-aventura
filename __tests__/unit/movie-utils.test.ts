/**
 * PRUEBAS UNITARIAS - Funciones de utilidad de películas
 *
 * Las pruebas unitarias verifican el funcionamiento de funciones
 * individuales de forma aislada.
 */

import {
  getMovieById,
  searchMovies,
  sortMovies,
  getTopRatedMovies,
  getMoviesByYear,
  isValidEmail,
  validateContactForm,
  formatDuration,
  getUniqueYears,
} from "@/lib/movie-utils"
import { movies } from "@/lib/movies"

describe("Pruebas Unitarias - movie-utils", () => {
  // ============================================
  // PRUEBAS: getMovieById
  // ============================================
  describe("getMovieById", () => {
    it("debe retornar la película correcta cuando el ID existe", () => {
      const movie = getMovieById(1)
      expect(movie).toBeDefined()
      expect(movie?.id).toBe(1)
      expect(movie?.title).toBe("Indiana Jones y el Dial del Destino")
    })

    it("debe retornar undefined cuando el ID no existe", () => {
      const movie = getMovieById(999)
      expect(movie).toBeUndefined()
    })

    it("debe retornar undefined para ID negativo", () => {
      const movie = getMovieById(-1)
      expect(movie).toBeUndefined()
    })
  })

  // ============================================
  // PRUEBAS: searchMovies
  // ============================================
  describe("searchMovies", () => {
    it("debe retornar todas las películas cuando el término está vacío", () => {
      const results = searchMovies("")
      expect(results.length).toBe(movies.length)
    })

    it("debe encontrar películas por título", () => {
      const results = searchMovies("Indiana")
      expect(results.length).toBeGreaterThan(0)
      expect(results[0].title).toContain("Indiana")
    })

    it("debe encontrar películas por director", () => {
      const results = searchMovies("James Cameron")
      expect(results.length).toBeGreaterThan(0)
      expect(results.some((m) => m.director.includes("James Cameron"))).toBe(true)
    })

    it("debe encontrar películas por actor", () => {
      const results = searchMovies("Harrison Ford")
      expect(results.length).toBeGreaterThan(0)
    })

    it("debe ser case-insensitive", () => {
      const results1 = searchMovies("DUNE")
      const results2 = searchMovies("dune")
      expect(results1.length).toBe(results2.length)
    })

    it("debe retornar array vacío cuando no hay coincidencias", () => {
      const results = searchMovies("xyznonexistent123")
      expect(results.length).toBe(0)
    })
  })

  // ============================================
  // PRUEBAS: sortMovies
  // ============================================
  describe("sortMovies", () => {
    it("debe ordenar alfabéticamente A-Z", () => {
      const sorted = sortMovies(movies, "title-asc")
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].title.localeCompare(sorted[i + 1].title)).toBeLessThanOrEqual(0)
      }
    })

    it("debe ordenar alfabéticamente Z-A", () => {
      const sorted = sortMovies(movies, "title-desc")
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].title.localeCompare(sorted[i + 1].title)).toBeGreaterThanOrEqual(0)
      }
    })

    it("debe ordenar por año más reciente", () => {
      const sorted = sortMovies(movies, "year-desc")
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].year).toBeGreaterThanOrEqual(sorted[i + 1].year)
      }
    })

    it("debe ordenar por año más antiguo", () => {
      const sorted = sortMovies(movies, "year-asc")
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].year).toBeLessThanOrEqual(sorted[i + 1].year)
      }
    })

    it("debe ordenar por mejor calificadas", () => {
      const sorted = sortMovies(movies, "rating-desc")
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].rating).toBeGreaterThanOrEqual(sorted[i + 1].rating)
      }
    })

    it("debe ordenar por menor calificadas", () => {
      const sorted = sortMovies(movies, "rating-asc")
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].rating).toBeLessThanOrEqual(sorted[i + 1].rating)
      }
    })

    it("no debe mutar el array original", () => {
      const original = [...movies]
      sortMovies(movies, "title-asc")
      expect(movies).toEqual(original)
    })
  })

  // ============================================
  // PRUEBAS: getTopRatedMovies
  // ============================================
  describe("getTopRatedMovies", () => {
    it("debe retornar el número correcto de películas", () => {
      const top3 = getTopRatedMovies(3)
      expect(top3.length).toBe(3)
    })

    it("debe retornar películas ordenadas por rating descendente", () => {
      const top5 = getTopRatedMovies(5)
      for (let i = 0; i < top5.length - 1; i++) {
        expect(top5[i].rating).toBeGreaterThanOrEqual(top5[i + 1].rating)
      }
    })

    it("debe usar 3 como valor por defecto", () => {
      const topDefault = getTopRatedMovies()
      expect(topDefault.length).toBe(3)
    })
  })

  // ============================================
  // PRUEBAS: getMoviesByYear
  // ============================================
  describe("getMoviesByYear", () => {
    it("debe retornar películas del año especificado", () => {
      const movies2023 = getMoviesByYear(2023)
      movies2023.forEach((movie) => {
        expect(movie.year).toBe(2023)
      })
    })

    it("debe retornar array vacío para año sin películas", () => {
      const movies1900 = getMoviesByYear(1900)
      expect(movies1900.length).toBe(0)
    })
  })

  // ============================================
  // PRUEBAS: isValidEmail
  // ============================================
  describe("isValidEmail", () => {
    it("debe validar emails correctos", () => {
      expect(isValidEmail("test@example.com")).toBe(true)
      expect(isValidEmail("user.name@domain.org")).toBe(true)
      expect(isValidEmail("user+tag@domain.co")).toBe(true)
    })

    it("debe rechazar emails incorrectos", () => {
      expect(isValidEmail("")).toBe(false)
      expect(isValidEmail("invalid")).toBe(false)
      expect(isValidEmail("invalid@")).toBe(false)
      expect(isValidEmail("@domain.com")).toBe(false)
      expect(isValidEmail("user@.com")).toBe(false)
    })
  })

  // ============================================
  // PRUEBAS: validateContactForm
  // ============================================
  describe("validateContactForm", () => {
    it("debe validar formulario correcto", () => {
      const result = validateContactForm({
        name: "Juan Pérez",
        email: "juan@example.com",
        message: "Este es un mensaje de prueba válido",
      })
      expect(result.isValid).toBe(true)
      expect(Object.keys(result.errors).length).toBe(0)
    })

    it("debe detectar nombre vacío", () => {
      const result = validateContactForm({
        name: "",
        email: "juan@example.com",
        message: "Mensaje de prueba válido",
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.name).toBeDefined()
    })

    it("debe detectar nombre muy corto", () => {
      const result = validateContactForm({
        name: "A",
        email: "juan@example.com",
        message: "Mensaje de prueba válido",
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.name).toContain("2 caracteres")
    })

    it("debe detectar email inválido", () => {
      const result = validateContactForm({
        name: "Juan Pérez",
        email: "invalid-email",
        message: "Mensaje de prueba válido",
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.email).toBeDefined()
    })

    it("debe detectar mensaje muy corto", () => {
      const result = validateContactForm({
        name: "Juan Pérez",
        email: "juan@example.com",
        message: "Corto",
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.message).toContain("10 caracteres")
    })

    it("debe detectar múltiples errores", () => {
      const result = validateContactForm({
        name: "",
        email: "",
        message: "",
      })
      expect(result.isValid).toBe(false)
      expect(Object.keys(result.errors).length).toBe(3)
    })
  })

  // ============================================
  // PRUEBAS: formatDuration
  // ============================================
  describe("formatDuration", () => {
    it("debe formatear duración con horas y minutos", () => {
      expect(formatDuration("150 min")).toBe("2h 30min")
    })

    it("debe formatear duración solo horas", () => {
      expect(formatDuration("120 min")).toBe("2h")
    })

    it("debe formatear duración solo minutos", () => {
      expect(formatDuration("45 min")).toBe("45 min")
    })

    it("debe retornar string original si no es número", () => {
      expect(formatDuration("invalid")).toBe("invalid")
    })
  })

  // ============================================
  // PRUEBAS: getUniqueYears
  // ============================================
  describe("getUniqueYears", () => {
    it("debe retornar años únicos", () => {
      const years = getUniqueYears()
      const uniqueYears = new Set(years)
      expect(years.length).toBe(uniqueYears.size)
    })

    it("debe retornar años ordenados descendentemente", () => {
      const years = getUniqueYears()
      for (let i = 0; i < years.length - 1; i++) {
        expect(years[i]).toBeGreaterThan(years[i + 1])
      }
    })
  })
})
