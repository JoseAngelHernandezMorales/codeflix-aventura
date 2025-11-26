import { notFound } from "next/navigation"
import { Star, Clock, Calendar, Play, Plus, Share2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { movies } from "@/lib/movies"

export default function MovieDetailPage({ params }: { params: { id: string } }) {
  const movie = movies.find((m) => m.id === Number.parseInt(params.id))

  if (!movie) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-12 bg-gradient-to-b from-emerald-950 to-background">
        <div className="container mx-auto px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-emerald-300 hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al catálogo
          </Link>
        </div>
      </section>

      {/* Movie Details */}
      <section className="py-12 -mt-6 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[300px,1fr] gap-8">
            {/* Poster */}
            <div className="hidden lg:block">
              <Card className="overflow-hidden border-border">
                <img src={movie.poster || "/placeholder.svg"} alt={movie.title} className="w-full h-auto" />
              </Card>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{movie.title}</h1>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-accent fill-accent" />
                    <span className="text-xl font-semibold">{movie.rating}</span>
                    <span className="text-muted-foreground">/10</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{movie.year}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{movie.duration}</span>
                  </div>
                  <Badge className="bg-primary/10 text-primary border-primary/20">{movie.category}</Badge>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button size="lg" className="bg-primary hover:bg-primary-dark text-background font-semibold gap-2">
                    <Play className="h-5 w-5" fill="currentColor" />
                    Ver Ahora
                  </Button>
                  <Button size="lg" variant="outline" className="border-border gap-2 bg-transparent">
                    <Plus className="h-5 w-5" />
                    Mi Lista
                  </Button>
                  <Button size="lg" variant="outline" className="border-border gap-2 bg-transparent">
                    <Share2 className="h-5 w-5" />
                    Compartir
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold mb-3">Sinopsis</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed text-pretty">{movie.synopsis}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-4">
                  <div>
                    <h3 className="font-semibold mb-2 text-primary">Director</h3>
                    <p className="text-muted-foreground">{movie.director}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-primary">Reparto Principal</h3>
                    <p className="text-muted-foreground">{movie.cast.join(", ")}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h2 className="text-2xl font-bold mb-4">Tráiler Oficial</h2>
                <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                  <iframe
                    src={movie.trailer}
                    title={`${movie.title} - Tráiler Oficial`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
