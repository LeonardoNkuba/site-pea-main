"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { motion } from "framer-motion"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">Entre em Contato</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tem alguma dúvida ou quer fazer parte do movimento PEA? Estamos aqui para ajudar e ouvir suas ideias.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Envie sua Mensagem</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Nome Completo
                      </label>
                      <Input id="name" placeholder="Seu nome completo" className="w-full" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <Input id="email" type="email" placeholder="seu@email.com" className="w-full" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Assunto
                    </label>
                    <Input id="subject" placeholder="Assunto da sua mensagem" className="w-full" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Mensagem
                    </label>
                    <Textarea id="message" placeholder="Escreva sua mensagem aqui..." rows={6} className="w-full" />
                  </div>
                  <Button
                    type="submit"
                    size="default"
                    className="w-full max-w-xs mx-auto bg-primary hover:bg-green-600 hover:shadow-lg hover:shadow-green-500/25 hover:scale-105 transition-all duration-500 ease-out transform text-base py-3"
                  >
                    Enviar Mensagem
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Informações de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 hover:bg-green-200 hover:scale-110 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-500 cursor-pointer">
                    <Mail className="h-6 w-6 text-primary hover:text-green-600 transition-colors duration-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    <p className="text-muted-foreground">geral-pea@outlook.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 hover:bg-green-200 hover:scale-110 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-500 cursor-pointer">
                    <Phone className="h-6 w-6 text-primary hover:text-green-600 transition-colors duration-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Telefone</h4>
                    <p className="text-muted-foreground">(+244) 953 495 980</p>
                    <p className="text-muted-foreground">(+244) 922 882 114</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 hover:bg-green-200 hover:scale-110 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-500 cursor-pointer">
                    <MapPin className="h-6 w-6 text-primary hover:text-green-600 transition-colors duration-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Localização</h4>
                    <p className="text-muted-foreground">
                      Luanda, Angola
                      <br />
                      Expandindo para todas as províncias
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h4 className="font-semibold text-foreground mb-3">Horário de Atendimento</h4>
                <div className="space-y-2 text-muted-foreground">
                  <p>Segunda a Sexta: 8:00 - 18:00</p>
                  <p>Sábado: 9:00 - 13:00</p>
                  <p>Domingo: Fechado</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent/5 border-accent/20">
              <CardContent className="p-6">
                <h4 className="font-semibold text-foreground mb-3">Resposta Rápida</h4>
                <p className="text-muted-foreground mb-4">
                  Respondemos todas as mensagens em até 24 horas durante dias úteis.
                </p>
                <Button
                  variant="outline"
                  className="w-full max-w-xs mx-auto bg-transparent border-2 border-accent hover:bg-green-600 hover:text-white hover:border-green-600 hover:shadow-lg hover:shadow-green-500/25 hover:scale-105 transition-all duration-500 ease-out transform text-base py-3"
                >
                  WhatsApp: (+244) 953 495 980
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
