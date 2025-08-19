"use client"

import { Button } from "@/components/ui/button"
import { ChevronRight, Play, ChevronLeft } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

const heroSlides = [
  {
    image: "/conheceropea.jpg",
    cta: "Quero conhecer o PEA",
  },
  {
    title: "Bootcamps",
    description:
      "Programas de capacitação intensiva que preparam jovens para os desafios do mercado de trabalho moderno.",
    image: "/coding-bootcamp-students.png",
    cta: "Ver Bootcamps",
  },
  {
    image: "/nossoscursos.jpg",
    cta: "Explorar Labs",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)


  // Array fixo de posições para evitar problemas de hydration
  const particlePositions = [
    { left: 5, top: 10 }, { left: 15, top: 30 }, { left: 25, top: 50 }, { left: 35, top: 70 }, { left: 45, top: 90 },
    { left: 55, top: 20 }, { left: 65, top: 40 }, { left: 75, top: 60 }, { left: 85, top: 80 }, { left: 95, top: 15 },
    { left: 10, top: 25 }, { left: 20, top: 45 }, { left: 30, top: 65 }, { left: 40, top: 85 }, { left: 50, top: 5 },
    { left: 60, top: 35 }, { left: 70, top: 55 }, { left: 80, top: 75 }, { left: 90, top: 95 }, { left: 12, top: 60 },
    { left: 22, top: 80 }, { left: 32, top: 20 }, { left: 42, top: 40 }, { left: 52, top: 60 }, { left: 62, top: 80 },
    { left: 72, top: 10 }, { left: 82, top: 30 }, { left: 92, top: 50 }, { left: 18, top: 70 }, { left: 28, top: 90 },
  ];

  return (
  <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden py-8 sm:py-12 md:py-20 scroll-mt-20">
      {/* Background and particles */}
      <div className="absolute inset-0 bg-gradient-to-br from-pea-green/20 via-background to-pea-yellow/10">
        <AnimatePresence mode="wait">
          {heroSlides.map((slide, idx) => (
            idx === currentSlide && (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 bg-cover bg-center opacity-20 min-h-[220px] sm:min-h-[320px] md:min-h-[420px] lg:min-h-[520px]"
                style={{ backgroundImage: `url('${slide.image}')` }}
              />
            )
          ))}
        </AnimatePresence>
        {/* Enhanced animated particles */}
        <div className="absolute inset-0">
          {particlePositions.map((pos, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-pea-yellow/40 rounded-full"
              animate={{
                x: [0, 150, 0],
                y: [0, -150, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 4 + i * 0.3,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.2,
              }}
              style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main content */}
  <div className="relative z-10 container mx-auto px-2 sm:px-4 text-center min-h-[220px] sm:min-h-[320px] md:min-h-[420px] lg:min-h-[520px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl sm:max-w-3xl md:max-w-4xl mx-auto"
          >
            <h1 className="font-heading text-3xl sm:text-5xl md:text-7xl font-bold text-foreground mb-4 sm:mb-6 break-words">
              {heroSlides[currentSlide].title}
            </h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-2xl md:text-4xl font-semibold text-pea-green mb-4 sm:mb-8"
            >
              
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-xl md:text-3xl text-muted-foreground mb-6 sm:mb-12 max-w-xl sm:max-w-3xl mx-auto font-bold"
            >
              {heroSlides[currentSlide].description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full"
            >
              <Button
                size="default"
                className="text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3 bg-green-300 text-green-900 border border-green-400 hover:bg-green-600 hover:text-white hover:border-green-600 hover:shadow-xl hover:shadow-green-500/30 hover:scale-105 transition-all duration-500 ease-out transform w-full sm:w-auto min-h-0 h-auto"
              >
                {heroSlides[currentSlide].cta}
                <ChevronRight className="ml-2 h-4 w-4 hover:translate-x-1 transition-transform duration-500" />
              </Button>
              <Button
                variant="outline"
                size="default"
                className="text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3 bg-green-200 border-green-400 text-green-900 hover:bg-green-600 hover:text-white hover:border-green-600 hover:shadow-xl hover:shadow-green-500/30 hover:scale-105 transition-all duration-500 ease-out transform w-full sm:w-auto min-h-0 h-auto"
              >
                <Play className="mr-2 h-4 w-4 hover:scale-110 transition-transform duration-500" />
                Ver vídeo
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel navigation buttons */}
  <div className="absolute left-2 right-2 sm:left-4 sm:right-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="pointer-events-auto bg-green-200 border-green-400 text-green-900 hover:bg-green-600 hover:text-white hover:border-green-600 hover:shadow-lg hover:shadow-green-500/25 hover:scale-110 transition-all duration-400 ease-out transform w-8 h-8 sm:w-10 sm:h-10 min-w-0 min-h-0"
          >
            <ChevronLeft className="h-4 w-4 hover:scale-105 transition-transform duration-300" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="pointer-events-auto bg-green-200 border-green-400 text-green-900 hover:bg-green-600 hover:text-white hover:border-green-600 hover:shadow-lg hover:shadow-green-500/25 hover:scale-110 transition-all duration-400 ease-out transform w-8 h-8 sm:w-10 sm:h-10 min-w-0 min-h-0"
          >
            <ChevronRight className="h-4 w-4 hover:scale-105 transition-transform duration-300" />
          </Button>
        </div>

        {/* Carousel dots */}
  <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-500 hover:scale-150 hover:shadow-lg hover:shadow-green-500/40 ${
                index === currentSlide
                  ? "bg-pea-yellow scale-125 shadow-lg shadow-yellow-500/40"
                  : "bg-white/40 hover:bg-green-400"
              }`}
            />
          ))}
        </div>

        {/* Fixed images below carousel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 sm:mt-20"
        >
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center overflow-hidden w-full">
            {[
              {
                src: "/Cursosonline.jpg",
                alt: "Workshop Juventude Africana"
              },
              {
                src: "/curso3.jpeg",
                alt: "Bootcamp Prático"
              },
              {
                src: "/cursos2.jpg",
                alt: "Feira de Projetos"
              }
            ].map((img, i) => (
              <motion.div
                key={i}
                className="w-24 h-14 sm:w-64 sm:h-40 rounded-xl overflow-hidden shadow-md cursor-pointer hover:shadow-lg hover:shadow-green-500/25 transition-all duration-500"
                whileHover={{ scale: 1.08, y: -15 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                animate={{
                  y: [0, -10, 0],
                }}
                style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: '3s',
                  animationIterationCount: 'infinite',
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-110 hover:brightness-110 transition-all duration-700 ease-out"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
