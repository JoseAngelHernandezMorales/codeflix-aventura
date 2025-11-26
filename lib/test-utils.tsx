import type React from "react"
import type { ReactElement } from "react"
import { render, type RenderOptions } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

// Providers para envolver componentes en tests
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>
}

// Función de render personalizada
const customRender = (ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) => {
  return {
    user: userEvent.setup(),
    ...render(ui, { wrapper: AllTheProviders, ...options }),
  }
}

// Re-exportar todo de testing-library
export * from "@testing-library/react"
export { customRender as render }
export { userEvent }
