"use client"

import { useState, useEffect } from "react"
import { Play, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import { movies } from "@/lib/movies"

const heroMovies = movies.slice(0, 3).map((movie) => ({
  title: movie.title,
  description: movie.synopsis.substring(0, 200) + "...",
  image: movie.image,
}))

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroMovies.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const currentMovie = heroMovies[currentSlide]

  return (
    <section
      id="inicio"
      className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950"
    >
      <Header />

      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%2310b981' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full border border-primary/30">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Película Destacada</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight text-white">
              {currentMovie.title}
            </h1>

            <p className="text-lg md:text-xl text-emerald-100 text-pretty max-w-2xl leading-relaxed">
              {currentMovie.description}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary-dark text-background font-semibold gap-2 glow-effect"
              >
                <Play className="h-5 w-5" fill="currentColor" />
                Ver Ahora
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-emerald-400/30 hover:bg-emerald-400/10 gap-2 bg-transparent text-white hover:text-white"
              >
                <Info className="h-5 w-5" />
                Más Información
              </Button>
            </div>

            {/* Slide Indicators */}
            <div className="flex gap-2 pt-8">
              {heroMovies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "w-12 bg-primary" : "w-8 bg-emerald-400/30"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}
