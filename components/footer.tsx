"use client"

import { Button } from "@/components/ui/button"
import { Facebook, Linkedin, Instagram, Youtube, Mail, Phone } from "lucide-react"
import Link from "next/link"

const quickLinks = [
  { name: "Sobre o PEA", href: "/#about" },
  { name: "Oportunidades", href: "/#opportunities" },
  { name: "Parceiros", href: "/#partners" },
  { name: "Comunidade", href: "/#community" },
  { name: "Contato", href: "/#contact" },
]

const programs = [
  { name: "Bootcamps", href: "/bootcamp" },
  { name: "Mentorias", href: "/mentoring" },
  { name: "Estágios", href: "/internships" },
  { name: "Hackathons", href: "/hackathons" },
  { name: "Laboratórios", href: "/labs" },
]

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/programa_de_extensao_academica/?igsh=MXFjcGF0bDk0cWh2OA%3D%3D#" },
  { name: "YouTube", icon: Youtube, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-2 sm:px-4 py-8 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1 mb-8 sm:mb-0">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">PEA</h3>
            <p className="text-primary-foreground/80 mb-4 sm:mb-6 text-sm sm:text-base">
              Um movimento nacional de transformação conectando academia, mercado e sociedade para um futuro melhor.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-xs sm:text-sm">geral-pea@outlook.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-xs sm:text-sm">(+244) 953 495 980</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mb-8 sm:mb-0">
            <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-4">Links Rápidos</h4>
            <ul className="space-y-1 sm:space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-xs sm:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="mb-8 sm:mb-0">
            <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-4">Programas</h4>
            <ul className="space-y-1 sm:space-y-2">
              {programs.map((program) => (
                <li key={program.name}>
              <Link
                href={program.href}
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-xs sm:text-base"
              >
                {program.name}
              </Link>
</li>

              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Redes Sociais</h4>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="outline"
                  size="icon"
                  className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                  asChild
                >
                  <a
                    href={social.href}
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Siga-nos para acompanhar as últimas novidades e oportunidades.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/80 text-sm">
              © 2024 PEA - Programa de Extensão Acadêmica. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground">
                Política de Privacidade
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
