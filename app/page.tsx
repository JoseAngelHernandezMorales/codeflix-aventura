import Hero from "@/components/hero"
import FeaturedMovies from "@/components/featured-movies"
import MovieCatalog from "@/components/movie-catalog"
import AboutSection from "@/components/about-section"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedMovies />
      <MovieCatalog />
      <AboutSection />
      <ContactForm />
      <Footer />
    </main>
  )
}
