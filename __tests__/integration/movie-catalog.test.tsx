/**
 * PRUEBAS DE INTEGRACIÓN - Catálogo de Películas
 *
 * Las pruebas de integración verifican que múltiples componentes
 * trabajen correctamente juntos.
 */

import { render, screen, fireEvent, waitFor } from "@/lib/test-utils"
import MovieCatalog from "@/components/movie-catalog"
import { movies } from "@/lib/movies"

describe("Pruebas de Integración - MovieCatalog", () => {
  // ============================================
  // PRUEBAS: Renderizado Inicial
  // ============================================
  describe("Renderizado Inicial", () => {
    it("debe renderizar el componente correctamente", () => {
      render(<MovieCatalog />)
      expect(screen.getByText("Catálogo")).toBeInTheDocument()
    })

    it("debe mostrar todas las películas inicialmente", () => {
      render(<MovieCatalog />)
      expect(screen.getByText(`${movies.length} películas encontradas`)).toBeInTheDocument()
    })

    it("debe mostrar el buscador", () => {
      render(<MovieCatalog />)
      expect(screen.getByPlaceholderText("Buscar películas...")).toBeInTheDocument()
    })

    it("debe mostrar el selector de ordenamiento", () => {
      render(<MovieCatalog />)
      expect(screen.getByRole("combobox")).toBeInTheDocument()
    })
  })

  // ============================================
  // PRUEBAS: Funcionalidad de Búsqueda
  // ============================================
  describe("Funcionalidad de Búsqueda", () => {
    it("debe filtrar películas al escribir en el buscador", async () => {
      render(<MovieCatalog />)

      const searchInput = screen.getByPlaceholderText("Buscar películas...")
      fireEvent.change(searchInput, { target: { value: "Indiana" } })

      await waitFor(() => {
        expect(screen.getByText(/Indiana Jones/)).toBeInTheDocument()
      })
    })

    it("debe mostrar mensaje cuando no hay resultados", async () => {
      render(<MovieCatalog />)

      const searchInput = screen.getByPlaceholderText("Buscar películas...")
      fireEvent.change(searchInput, { target: { value: "xyznonexistent" } })

      await waitFor(() => {
        expect(screen.getByText("No se encontraron películas con los criterios de búsqueda.")).toBeInTheDocument()
      })
    })

    it("debe actualizar el contador de resultados", async () => {
      render(<MovieCatalog />)

      const searchInput = screen.getByPlaceholderText("Buscar películas...")
      fireEvent.change(searchInput, { target: { value: "Dune" } })

      await waitFor(() => {
        expect(screen.getByText("1 películas encontradas")).toBeInTheDocument()
      })
    })

    it("debe limpiar filtros al borrar búsqueda", async () => {
      render(<MovieCatalog />)

      const searchInput = screen.getByPlaceholderText("Buscar películas...")

      // Filtrar
      fireEvent.change(searchInput, { target: { value: "Indiana" } })
      await waitFor(() => {
        expect(screen.queryByText(`${movies.length} películas encontradas`)).not.toBeInTheDocument()
      })

      // Limpiar
      fireEvent.change(searchInput, { target: { value: "" } })
      await waitFor(() => {
        expect(screen.getByText(`${movies.length} películas encontradas`)).toBeInTheDocument()
      })
    })
  })

  // ============================================
  // PRUEBAS: Cards de Películas
  // ============================================
  describe("Cards de Películas", () => {
    it("debe mostrar el título de cada película", () => {
      render(<MovieCatalog />)

      movies.forEach((movie) => {
        expect(screen.getByText(movie.title)).toBeInTheDocument()
      })
    })

    it("debe mostrar el año de cada película", () => {
      render(<MovieCatalog />)

      const years = movies.map((m) => m.year.toString())
      years.forEach((year) => {
        expect(screen.getAllByText(year).length).toBeGreaterThan(0)
      })
    })

    it("debe mostrar el rating de cada película", () => {
      render(<MovieCatalog />)

      movies.forEach((movie) => {
        expect(screen.getAllByText(movie.rating.toString()).length).toBeGreaterThan(0)
      })
    })

    it("debe tener enlaces a páginas de detalle", () => {
      render(<MovieCatalog />)

      const links = screen.getAllByRole("link")
      expect(links.length).toBeGreaterThan(0)
    })
  })
})
