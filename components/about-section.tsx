import { Film, Users, Award, Globe } from "lucide-react"
import { Card } from "@/components/ui/card"

const stats = [
  {
    icon: Film,
    value: "500+",
    label: "Películas de Aventura",
  },
  {
    icon: Users,
    value: "1M+",
    label: "Usuarios Activos",
  },
  {
    icon: Award,
    value: "50+",
    label: "Premios Ganados",
  },
  {
    icon: Globe,
    value: "100+",
    label: "Países",
  },
]

export default function AboutSection() {
  return (
    <section id="sobre-nosotros" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre CodeFlix</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">
              Tu Destino para las Mejores <span className="text-gradient">Aventuras Cinematográficas</span>
            </h2>

            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              CodeFlix es la plataforma líder en streaming de películas de aventura. Desde épicas expediciones hasta
              emocionantes búsquedas de tesoros, ofrecemos la mejor selección de contenido para los amantes de la
              aventura.
            </p>

            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Nuestro equipo de expertos cinematográficos selecciona cuidadosamente cada título para garantizar que
              tengas acceso a las mejores historias de exploración, descubrimiento y valentía.
            </p>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground italic">
                Parte de la familia CodeFlix - Ingeniería de Software
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="/placeholder.svg?height=600&width=600"
                alt="CodeFlix Adventure"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card border-border p-6 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
