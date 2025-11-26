"use client"

import { useState } from "react"
import { Search, ArrowUpDown, Star, Clock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { movies } from "@/lib/movies"

export default function MovieCatalog() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("title-asc")

  const filteredMovies = movies
    .filter((movie) => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesSearch
    })
    .sort((a, b) => {
      if (sortBy === "title-asc") return a.title.localeCompare(b.title)
      if (sortBy === "title-desc") return b.title.localeCompare(a.title)
      if (sortBy === "year-desc") return b.year - a.year
      if (sortBy === "year-asc") return a.year - b.year
      if (sortBy === "rating-desc") return b.rating - a.rating
      if (sortBy === "rating-asc") return a.rating - b.rating
      return 0
    })

  return (
    <section id="catalogo" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Catálogo <span className="text-gradient">Completo</span>
          </h2>
          <p className="text-muted-foreground text-lg">Explora nuestra colección de películas de aventura</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-12 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar películas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card border-border h-12"
              />
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-[240px] bg-card border-border h-12">
                <ArrowUpDown className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title-asc">Alfabético (A-Z)</SelectItem>
                <SelectItem value="title-desc">Alfabético (Z-A)</SelectItem>
                <SelectItem value="year-desc">Año (Más reciente)</SelectItem>
                <SelectItem value="year-asc">Año (Más antiguo)</SelectItem>
                <SelectItem value="rating-desc">Mejor calificadas</SelectItem>
                <SelectItem value="rating-asc">Menor calificadas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{filteredMovies.length} películas encontradas</span>
          </div>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {filteredMovies.map((movie) => (
            <Link key={movie.id} href={`/movie/${movie.id}`}>
              <Card className="movie-card bg-card border-border overflow-hidden group cursor-pointer h-full">
                <div className="relative aspect-[2/3] overflow-hidden">
                  <img
                    src={movie.poster || "/placeholder.svg"}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1">
                    <Star className="h-3 w-3 text-accent fill-accent" />
                    <span className="text-xs font-semibold">{movie.rating}</span>
                  </div>
                </div>

                <div className="p-3 space-y-2">
                  <h3 className="font-bold text-sm text-balance line-clamp-2 group-hover:text-primary transition-colors">
                    {movie.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{movie.year}</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{movie.duration}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No se encontraron películas con los criterios de búsqueda.</p>
          </div>
        )}
      </div>
    </section>
  )
}
