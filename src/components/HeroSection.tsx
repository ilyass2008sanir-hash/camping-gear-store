import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri"
import { useState } from "react"

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = [
    {
      title: "Équipez-vous pour l'aventure",
      subtitle: "7 essentiels de camping testés sur le terrain",
      image: "https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?auto=format&fit=crop&w=1600&q=80",
      alt: "Scène de camping avec du matériel",
    },
    {
      title: "Léger. Solide. Essentiel.",
      subtitle: "De la tente au sac de couchage, tout est là",
      image: "https://images.unsplash.com/photo-1444012104069-996724bf4a0a?auto=format&fit=crop&w=1600&q=80",
      alt: "Tente installée dans une clairière",
    },
  ]

  return (
    <section className="pt-24 pb-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative h-96 md:h-[600px]">
          <div className="absolute inset-0">
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].alt}
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          <div className="absolute inset-0 flex items-end justify-between px-4 pb-8">
            <div className="text-white text-center">
              <h2 className="text-4xl font-serif font-bold md:text-5xl mb-2">
                {slides[currentSlide].title}
              </h2>
              <p className="text-lg md:text-xl max-w-xl">
                {slides[currentSlide].subtitle}
              </p>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                className="p-3 bg-white/20 hover:bg-white/30 rounded-full text-white"
              >
                <RiArrowLeftSLine />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                className="p-3 bg-white/20 hover:bg-white/30 rounded-full text-white"
              >
                <RiArrowRightSLine />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}