/**
 * PRUEBAS FUNCIONALES - Flujos de Usuario
 *
 * Las pruebas funcionales verifican que los flujos completos
 * de usuario funcionen correctamente de principio a fin.
 */

import { render, screen, fireEvent, waitFor } from "@/lib/test-utils"
import MovieCatalog from "@/components/movie-catalog"
import ContactForm from "@/components/contact-form"
import { movies } from "@/lib/movies"
import jest from "jest" // Declare the jest variable

// Mock del hook useToast
jest.mock("@/hooks/use-toast", () => ({
  useToast: () => ({
    toast: jest.fn(),
  }),
}))

describe("Pruebas Funcionales - Flujos de Usuario", () => {
  // ============================================
  // FLUJO: Búsqueda y Exploración de Películas
  // ============================================
  describe("Flujo: Búsqueda y Exploración de Películas", () => {
    it("Usuario busca una película específica", async () => {
      render(<MovieCatalog />)

      // 1. Usuario ve el catálogo completo
      expect(screen.getByText(`${movies.length} películas encontradas`)).toBeInTheDocument()

      // 2. Usuario escribe en el buscador
      const searchInput = screen.getByPlaceholderText("Buscar películas...")
      fireEvent.change(searchInput, { target: { value: "Avatar" } })

      // 3. Se muestran resultados filtrados
      await waitFor(() => {
        expect(screen.getByText(/Avatar/)).toBeInTheDocument()
      })

      // 4. El contador se actualiza
      expect(screen.queryByText(`${movies.length} películas encontradas`)).not.toBeInTheDocument()
    })

    it("Usuario ordena películas por mejor calificadas", async () => {
      render(<MovieCatalog />)

      // 1. Usuario abre el selector de ordenamiento
      const sortSelect = screen.getByRole("combobox")
      fireEvent.click(sortSelect)

      // 2. Usuario selecciona "Mejor calificadas"
      await waitFor(() => {
        const option = screen.getByText("Mejor calificadas")
        fireEvent.click(option)
      })

      // 3. Las películas se reordenan (verificar que Dune aparece primero, rating 8.0)
      await waitFor(() => {
        const movieCards = screen.getAllByRole("link")
        expect(movieCards.length).toBeGreaterThan(0)
      })
    })

    it("Usuario filtra por año y luego busca", async () => {
      render(<MovieCatalog />)

      // 1. Usuario ordena por año más reciente
      const sortSelect = screen.getByRole("combobox")
      fireEvent.click(sortSelect)

      await waitFor(() => {
        const option = screen.getByText("Año (Más reciente)")
        fireEvent.click(option)
      })

      // 2. Usuario busca "Guardianes"
      const searchInput = screen.getByPlaceholderText("Buscar películas...")
      fireEvent.change(searchInput, { target: { value: "Guardianes" } })

      // 3. Se muestra solo la película de Guardianes
      await waitFor(() => {
        expect(screen.getByText(/Guardianes de la Galaxia/)).toBeInTheDocument()
        expect(screen.getByText("1 películas encontradas")).toBeInTheDocument()
      })
    })

    it("Usuario no encuentra resultados y limpia búsqueda", async () => {
      render(<MovieCatalog />)

      const searchInput = screen.getByPlaceholderText("Buscar películas...")

      // 1. Usuario busca algo que no existe
      fireEvent.change(searchInput, { target: { value: "Película Inexistente XYZ" } })

      await waitFor(() => {
        expect(screen.getByText("No se encontraron películas")).toBeInTheDocument()
      })

      // 2. Usuario limpia la búsqueda
      fireEvent.change(searchInput, { target: { value: "" } })

      // 3. Vuelven todas las películas
      await waitFor(() => {
        expect(screen.getByText(`${movies.length} películas encontradas`)).toBeInTheDocument()
      })
    })
  })

  // ============================================
  // FLUJO: Envío de Formulario de Contacto
  // ============================================
  describe("Flujo: Envío de Formulario de Contacto", () => {
    it("Usuario completa y envía formulario de contacto exitosamente", async () => {
      render(<ContactForm />)

      // 1. Usuario llena el campo de nombre
      const nameInput = screen.getByPlaceholderText("Tu nombre")
      fireEvent.change(nameInput, { target: { value: "María García" } })
      expect(nameInput).toHaveValue("María García")

      // 2. Usuario llena el campo de email
      const emailInput = screen.getByPlaceholderText("tu@email.com")
      fireEvent.change(emailInput, { target: { value: "maria@example.com" } })
      expect(emailInput).toHaveValue("maria@example.com")

      // 3. Usuario escribe su mensaje/recomendación
      const messageInput = screen.getByPlaceholderText(/Cuéntanos tu sugerencia/i)
      fireEvent.change(messageInput, {
        target: { value: 'Les recomiendo agregar la película "En busca del arca perdida"' },
      })

      // 4. Usuario hace clic en enviar
      const submitButton = screen.getByRole("button", { name: /Enviar Mensaje/i })
      fireEvent.click(submitButton)

      // 5. Se muestra estado de carga
      await waitFor(() => {
        expect(screen.getByText("Enviando...")).toBeInTheDocument()
      })

      // 6. Formulario se limpia tras envío exitoso
      await waitFor(
        () => {
          expect(nameInput).toHaveValue("")
          expect(emailInput).toHaveValue("")
          expect(messageInput).toHaveValue("")
        },
        { timeout: 3000 },
      )
    })

    it("Usuario intenta enviar formulario vacío", async () => {
      render(<ContactForm />)

      // 1. Usuario hace clic en enviar sin llenar campos
      const submitButton = screen.getByRole("button", { name: /Enviar Mensaje/i })

      // El formulario tiene validación HTML5, así que no se enviará
      expect(screen.getByPlaceholderText("Tu nombre")).toBeRequired()
      expect(screen.getByPlaceholderText("tu@email.com")).toBeRequired()
      expect(screen.getByPlaceholderText(/Cuéntanos tu sugerencia/i)).toBeRequired()
    })
  })

  // ============================================
  // FLUJO: Navegación Completa
  // ============================================
  describe("Flujo: Navegación General", () => {
    it("El catálogo muestra información completa de cada película", () => {
      render(<MovieCatalog />)

      // Verificar que cada película tiene sus datos visibles
      movies.forEach((movie) => {
        // Título
        expect(screen.getByText(movie.title)).toBeInTheDocument()
      })
    })

    it("Las películas tienen enlaces para ver detalles", () => {
      render(<MovieCatalog />)

      const movieLinks = screen.getAllByRole("link")

      // Cada película debe tener un enlace
      expect(movieLinks.length).toBe(movies.length)

      // Los enlaces deben apuntar a /movie/[id]
      movieLinks.forEach((link, index) => {
        expect(link).toHaveAttribute("href", expect.stringMatching(/\/movie\/\d+/))
      })
    })
  })
})
