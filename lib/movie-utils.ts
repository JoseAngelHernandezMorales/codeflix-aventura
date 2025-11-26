import { movies, type Movie } from "./movies"

/**
 * Obtiene una película por su ID
 */
export function getMovieById(id: number): Movie | undefined {
  return movies.find((movie) => movie.id === id)
}

/**
 * Filtra películas por término de búsqueda
 */
export function searchMovies(term: string): Movie[] {
  if (!term.trim()) return movies
  const lowerTerm = term.toLowerCase()
  return movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(lowerTerm) ||
      movie.director.toLowerCase().includes(lowerTerm) ||
      movie.cast.some((actor) => actor.toLowerCase().includes(lowerTerm)),
  )
}

/**
 * Ordena películas por diferentes criterios
 */
export function sortMovies(movieList: Movie[], sortBy: string): Movie[] {
  const sorted = [...movieList]

  switch (sortBy) {
    case "title-asc":
      return sorted.sort((a, b) => a.title.localeCompare(b.title))
    case "title-desc":
      return sorted.sort((a, b) => b.title.localeCompare(a.title))
    case "year-desc":
      return sorted.sort((a, b) => b.year - a.year)
    case "year-asc":
      return sorted.sort((a, b) => a.year - b.year)
    case "rating-desc":
      return sorted.sort((a, b) => b.rating - a.rating)
    case "rating-asc":
      return sorted.sort((a, b) => a.rating - b.rating)
    default:
      return sorted
  }
}

/**
 * Obtiene las películas mejor calificadas
 */
export function getTopRatedMovies(limit = 3): Movie[] {
  return [...movies].sort((a, b) => b.rating - a.rating).slice(0, limit)
}

/**
 * Obtiene películas por año
 */
export function getMoviesByYear(year: number): Movie[] {
  return movies.filter((movie) => movie.year === year)
}

/**
 * Valida el formato de email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Valida los datos del formulario de contacto
 */
export function validateContactForm(data: {
  name: string
  email: string
  message: string
}): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {}

  if (!data.name.trim()) {
    errors.name = "El nombre es requerido"
  } else if (data.name.trim().length < 2) {
    errors.name = "El nombre debe tener al menos 2 caracteres"
  }

  if (!data.email.trim()) {
    errors.email = "El email es requerido"
  } else if (!isValidEmail(data.email)) {
    errors.email = "El formato del email no es válido"
  }

  if (!data.message.trim()) {
    errors.message = "El mensaje es requerido"
  } else if (data.message.trim().length < 10) {
    errors.message = "El mensaje debe tener al menos 10 caracteres"
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Formatea la duración de una película
 */
export function formatDuration(duration: string): string {
  const minutes = Number.parseInt(duration)
  if (isNaN(minutes)) return duration

  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  if (hours === 0) return `${mins} min`
  if (mins === 0) return `${hours}h`
  return `${hours}h ${mins}min`
}

/**
 * Obtiene años únicos de las películas
 */
export function getUniqueYears(): number[] {
  const years = movies.map((movie) => movie.year)
  return [...new Set(years)].sort((a, b) => b - a)
}
