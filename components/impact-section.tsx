"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Users, Briefcase, MapPin, Calendar } from "lucide-react"

const stats = [
  {
    icon: Users,
    number: "5.000+",
    label: "Estudantes Capacitados",
    description: "Jovens transformados através dos nossos programas",
  },
  {
    icon: Briefcase,
    number: "1.000+",
    label: "Estágios por Ano",
    description: "Oportunidades reais de trabalho criadas",
  },
  {
    icon: MapPin,
    number: "18",
    label: "Províncias",
    description: "Cobertura nacional até 2030",
  },
  {
    icon: Calendar,
    number: "2030",
    label: "Meta Nacional",
    description: "Presença em todo território angolano",
  },
]

const timeline = [
  {
    year: "2024",
    title: "Lançamento Nacional",
    description: "Início das operações em Luanda e Benguela",
    status: "completed",
  },
  {
    year: "2025",
    title: "Expansão Regional",
    description: "Abertura em 5 províncias adicionais",
    status: "in-progress",
  },
  {
    year: "2027",
    title: "Consolidação",
    description: "Presença em 12 províncias com 3.000 estudantes",
    status: "planned",
  },
  {
    year: "2030",
    title: "Cobertura Nacional",
    description: "Todas as 18 províncias com 5.000+ estudantes",
    status: "planned",
  },
]

export function ImpactSection() {
  return (
    <section id= "impact" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">Impacto Esperado</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Nossos números refletem o compromisso com a transformação da educação e desenvolvimento profissional em
            Angola.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-primary mb-2"
                  >
                    {stat.number}
                  </motion.div>
                  <h3 className="font-semibold text-foreground mb-2">{stat.label}</h3>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="font-heading text-3xl font-bold text-center text-foreground mb-12">Linha do Tempo até 2030</h3>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-8 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <Card
                    className={`${
                      item.status === "completed"
                        ? "border-primary bg-primary/5"
                        : item.status === "in-progress"
                          ? "border-accent bg-accent/5"
                          : "border-border"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl font-bold text-primary">{item.year}</span>
                        <div
                          className={`w-3 h-3 rounded-full ${
                            item.status === "completed"
                              ? "bg-primary"
                              : item.status === "in-progress"
                                ? "bg-accent"
                                : "bg-muted-foreground"
                          }`}
                        ></div>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline dot */}
                <div
                  className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-4 border-background ${
                    item.status === "completed"
                      ? "bg-primary"
                      : item.status === "in-progress"
                        ? "bg-accent"
                        : "bg-muted-foreground"
                  }`}
                ></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
