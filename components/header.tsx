"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showHeader, setShowHeader] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      if (Math.floor(window.scrollY) === 0) {
        setShowHeader(true)
      } else {
        setShowHeader(false)
      }
      lastScrollY.current = window.scrollY
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      // Fecha o menu mobile após o scroll começar
      setTimeout(() => setIsMobileMenuOpen(false), 200)
    }
  }
  const handleScroll = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    const yOffset = -80 // altura do header fixo
    const y = element.getBoundingClientRect().top + window.scrollY + yOffset
    window.scrollTo({ top: y, behavior: "smooth" })

    // Fecha o menu mobile após o scroll
    setTimeout(() => setIsMobileMenuOpen(false), 200)

  }
}



  const navItems = [
    { label: "Início", id: "hero" },
    { label: "Sobre o PEA", id: "about" },
    { label: "Impacto", id: "impact" },
    { label: "Oportunidades", id: "opportunities" },
    { label: "Comunidade", id: "community" },
    { label: "Contato", id: "contact" },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: showHeader ? 0 : -120 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed top-0 left-0 w-screen z-50 bg-green-800 shadow-2xl border-b-2 border-green-900"
    >
      <div className="w-full px-0 sm:px-4">
        <div className="flex items-center justify-between h-16 w-full">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-2">
            <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-40 md:h-40 bg-white rounded-lg flex items-center justify-center shadow-lg border border-white/20 overflow-hidden p-0 m-0">
              <img src="/logo.jpg" alt="Logo PEA" className="w-full h-full object-contain" />
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => scrollToSection(item.id)}
                className="px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-green-400 via-green-500 to-green-700 text-white shadow-md border-none transition-all duration-300 ease-out hover:from-green-500 hover:to-green-800 hover:shadow-lg hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-300 active:scale-95"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-white hover:bg-pea-yellow text-pea-green hover:text-gray-900 font-bold shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-white hover:border-pea-yellow transform hover:scale-110 text-xs sm:text-base px-3 sm:px-6 py-2"
            >
              Junte-se ao PEA
            </Button>
          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-pea-yellow text-gray-900 hover:bg-white hover:text-pea-green transition-all duration-300 border border-pea-yellow hover:border-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden fixed top-16 left-0 w-screen bg-green-800 border-t-2 border-green-900 shadow-2xl z-50"
            >
              <nav className="py-4 flex flex-col gap-3 px-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleScroll(item.id)}
                    className="block w-full text-left px-4 py-2 bg-green-100 text-green-900 font-medium text-sm rounded-lg shadow-sm border border-green-200 transition-all duration-200 hover:bg-green-200 hover:text-green-800 hover:shadow-md hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-300 active:scale-95"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-2">
                  <Button
                    onClick={() => handleScroll("contact")}
                    className="w-full bg-green-200 hover:bg-green-300 text-green-900 font-semibold shadow-md hover:shadow-lg transition-all duration-300 border border-green-200 hover:border-green-400 text-sm py-2 rounded-lg"
                  >
                    Junte-se ao PEA
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
