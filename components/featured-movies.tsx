"use client"

import { Star, Clock, Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { movies } from "@/lib/movies"

const featuredMovies = movies.slice(0, 3)

export default function FeaturedMovies() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Películas <span className="text-gradient">Destacadas</span>
            </h2>
            <p className="text-muted-foreground text-lg">Las mejores aventuras cinematográficas del momento</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredMovies.map((movie) => (
            <Link key={movie.id} href={`/movie/${movie.id}`}>
              <Card className="movie-card bg-card border-border overflow-hidden group cursor-pointer">
                <div className="relative aspect-[2/3] overflow-hidden">
                  <img
                    src={movie.poster || "/placeholder.svg"}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Badge className="absolute top-4 right-4 bg-primary text-background font-semibold">Destacada</Badge>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-balance group-hover:text-primary transition-colors">
                    {movie.title}
                  </h3>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-accent fill-accent" />
                      <span className="font-semibold text-foreground">{movie.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{movie.year}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{movie.duration}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-pretty leading-relaxed line-clamp-3">{movie.synopsis}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
