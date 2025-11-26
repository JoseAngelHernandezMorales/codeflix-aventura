/**
 * PRUEBAS DE INTEGRACIÓN - Formulario de Contacto
 *
 * Verifica la interacción entre el formulario y sus validaciones.
 */

import { render, screen, fireEvent, waitFor } from "@/lib/test-utils"
import ContactForm from "@/components/contact-form"
import jest from "jest" // Declare the jest variable

// Mock del hook useToast
jest.mock("@/hooks/use-toast", () => ({
  useToast: () => ({
    toast: jest.fn(),
  }),
}))

describe("Pruebas de Integración - ContactForm", () => {
  // ============================================
  // PRUEBAS: Renderizado
  // ============================================
  describe("Renderizado", () => {
    it("debe renderizar todos los campos del formulario", () => {
      render(<ContactForm />)

      expect(screen.getByLabelText(/Nombre Completo/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/Correo Electrónico/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/Mensaje/i)).toBeInTheDocument()
    })

    it("debe renderizar el botón de envío", () => {
      render(<ContactForm />)

      expect(screen.getByRole("button", { name: /Enviar Mensaje/i })).toBeInTheDocument()
    })

    it("debe mostrar el título de la sección", () => {
      render(<ContactForm />)

      expect(screen.getByText(/Contáctanos/i)).toBeInTheDocument()
    })
  })

  // ============================================
  // PRUEBAS: Interacción con Campos
  // ============================================
  describe("Interacción con Campos", () => {
    it("debe permitir escribir en el campo de nombre", async () => {
      render(<ContactForm />)

      const nameInput = screen.getByPlaceholderText("Tu nombre")
      fireEvent.change(nameInput, { target: { value: "Juan Pérez" } })

      expect(nameInput).toHaveValue("Juan Pérez")
    })

    it("debe permitir escribir en el campo de email", async () => {
      render(<ContactForm />)

      const emailInput = screen.getByPlaceholderText("tu@email.com")
      fireEvent.change(emailInput, { target: { value: "juan@example.com" } })

      expect(emailInput).toHaveValue("juan@example.com")
    })

    it("debe permitir escribir en el campo de mensaje", async () => {
      render(<ContactForm />)

      const messageInput = screen.getByPlaceholderText(/Cuéntanos tu sugerencia/i)
      fireEvent.change(messageInput, { target: { value: "Este es mi mensaje" } })

      expect(messageInput).toHaveValue("Este es mi mensaje")
    })
  })

  // ============================================
  // PRUEBAS: Envío del Formulario
  // ============================================
  describe("Envío del Formulario", () => {
    it("debe mostrar estado de carga al enviar", async () => {
      render(<ContactForm />)

      // Llenar campos
      fireEvent.change(screen.getByPlaceholderText("Tu nombre"), {
        target: { value: "Juan Pérez" },
      })
      fireEvent.change(screen.getByPlaceholderText("tu@email.com"), {
        target: { value: "juan@example.com" },
      })
      fireEvent.change(screen.getByPlaceholderText(/Cuéntanos tu sugerencia/i), {
        target: { value: "Este es un mensaje de prueba" },
      })

      // Enviar
      const submitButton = screen.getByRole("button", { name: /Enviar Mensaje/i })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText("Enviando...")).toBeInTheDocument()
      })
    })

    it("debe limpiar campos después de envío exitoso", async () => {
      render(<ContactForm />)

      const nameInput = screen.getByPlaceholderText("Tu nombre")
      const emailInput = screen.getByPlaceholderText("tu@email.com")
      const messageInput = screen.getByPlaceholderText(/Cuéntanos tu sugerencia/i)

      // Llenar campos
      fireEvent.change(nameInput, { target: { value: "Juan Pérez" } })
      fireEvent.change(emailInput, { target: { value: "juan@example.com" } })
      fireEvent.change(messageInput, { target: { value: "Mensaje de prueba largo" } })

      // Enviar
      fireEvent.click(screen.getByRole("button", { name: /Enviar Mensaje/i }))

      // Esperar que se limpien los campos
      await waitFor(
        () => {
          expect(nameInput).toHaveValue("")
          expect(emailInput).toHaveValue("")
          expect(messageInput).toHaveValue("")
        },
        { timeout: 3000 },
      )
    })
  })

  // ============================================
  // PRUEBAS: Validación HTML5
  // ============================================
  describe("Validación HTML5", () => {
    it("debe tener campos requeridos", () => {
      render(<ContactForm />)

      expect(screen.getByPlaceholderText("Tu nombre")).toBeRequired()
      expect(screen.getByPlaceholderText("tu@email.com")).toBeRequired()
      expect(screen.getByPlaceholderText(/Cuéntanos tu sugerencia/i)).toBeRequired()
    })

    it("debe tener tipo email en campo de correo", () => {
      render(<ContactForm />)

      expect(screen.getByPlaceholderText("tu@email.com")).toHaveAttribute("type", "email")
    })
  })
})
