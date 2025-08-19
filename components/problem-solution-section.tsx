"use client"

import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, CheckCircle, TrendingUp, Briefcase, GraduationCap } from "lucide-react"
import { motion } from "framer-motion"

const challenges = [
  {
    icon: TrendingUp,
    stat: "32%",
    title: "Taxa de Desemprego Jovem",
    description: "Alto índice de desemprego entre jovens qualificados",
  },
  {
    icon: GraduationCap,
    stat: "65%",
    title: "Currículos Desatualizados",
    description: "Formação acadêmica desalinhada com demandas do mercado",
  },
  {
    icon: Briefcase,
    stat: "78%",
    title: "Falta de Experiência Prática",
    description: "Estudantes sem experiência profissional relevante",
  },
]

const solutions = [
  {
    icon: CheckCircle,
    title: "Hackathons e Competições",
    description: "Eventos que estimulam a inovação e conectam talentos com empresas",
  },
  {
    icon: CheckCircle,
    title: "Programa de Estágios",
    description: "Oportunidades reais de trabalho em empresas parceiras",
  },
  {
    icon: CheckCircle,
    title: "Apoio Estudantil",
    description: "Mentoria, bolsas e suporte integral ao desenvolvimento",
  },
  {
    icon: CheckCircle,
    title: "Impacto Social",
    description: "Projetos que geram valor para a comunidade e sociedade",
  },
]

export function ProblemSolutionSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Challenges */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <AlertTriangle className="h-8 w-8 text-destructive" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">O Desafio</h2>
            </div>

            <div className="space-y-6">
              {challenges.map((challenge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-l-4 border-l-destructive">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                          <challenge.icon className="h-8 w-8 text-destructive" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-3xl font-bold text-destructive">{challenge.stat}</span>
                            <h3 className="font-semibold text-foreground">{challenge.title}</h3>
                          </div>
                          <p className="text-muted-foreground">{challenge.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <CheckCircle className="h-8 w-8 text-primary" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Nossa Resposta</h2>
            </div>

            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-l-4 border-l-primary hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <solution.icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">{solution.title}</h3>
                          <p className="text-muted-foreground">{solution.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
