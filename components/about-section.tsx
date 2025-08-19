"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, Lightbulb, Target, Heart, Award, Rocket, Globe, Zap } from "lucide-react"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

const features = [
  {
    icon: Users,
    title: "Conexão Academia-Mercado",
    description:
      "Aproximamos estudantes das oportunidades reais do mercado de trabalho através de parcerias estratégicas.",
    image: "/students-meeting-professionals.png",
  },
  {
    icon: Lightbulb,
    title: "Inovação e Tecnologia",
    description:
      "Laboratórios de inovação equipados com as mais modernas tecnologias para desenvolvimento de soluções.",
    image: "/innovation-lab-technology.png",
  },
  {
    icon: Target,
    title: "Formação Prática",
    description: "Bootcamps intensivos e workshops práticos que preparam os jovens para os desafios do século XXI.",
    image: "/practical-training-bootcamp.png",
  },
  {
    icon: Heart,
    title: "Impacto Social",
    description: "Programas voltados para o desenvolvimento comunitário e transformação social sustentável.",
    image: "/community-social-impact.png",
  },
]

const achievements = [
  { icon: Award, number: "500+", label: "Jovens Formados", color: "text-pea-green" },
  { icon: Rocket, number: "50+", label: "Startups Criadas", color: "text-pea-yellow" },
  { icon: Globe, number: "18", label: "Províncias Alcançadas", color: "text-blue-600" },
  { icon: Zap, number: "100+", label: "Projetos Inovadores", color: "text-purple-600" },
  { icon: Users, number: "200+", label: "Mentores Ativos", color: "text-green-600" },
  { icon: Target, number: "85%", label: "Taxa de Empregabilidade", color: "text-orange-600" },
]

const values = [
  {
    title: "Inovação",
    description: "Promovemos a criatividade e o pensamento disruptivo",
    icon: Lightbulb,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Colaboração",
    description: "Construímos pontes entre diferentes setores da sociedade",
    icon: Users,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Excelência",
    description: "Buscamos sempre os mais altos padrões de qualidade",
    icon: Award,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Impacto",
    description: "Focamos em resultados que transformam vidas e comunidades",
    icon: Heart,
    color: "bg-red-100 text-red-700",
  },
]

export function AboutSection() {
  const [currentAchievement, setCurrentAchievement] = useState(0)
  const [currentValue, setCurrentValue] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAchievement((prev) => (prev + 1) % achievements.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentValue((prev) => (prev + 1) % values.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="about" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">Sobre o PEA</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            O PEA conecta academia, mercado e sociedade através de bootcamps, mentorias, laboratórios de inovação e
            programas de impacto social, criando um ecossistema de transformação e desenvolvimento sustentável.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Nossos Números</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0.6, scale: 0.9 }}
                animate={{
                  opacity: index === currentAchievement ? 1 : 0.6,
                  scale: index === currentAchievement ? 1.1 : 0.9,
                }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.2, y: -8 }}
                className="text-center p-4 rounded-lg bg-white shadow-sm hover:bg-green-50 hover:shadow-xl hover:shadow-green-500/20 hover:border-green-300 border border-transparent transition-all duration-600 ease-out cursor-pointer"
              >
                <achievement.icon
                  className={`h-8 w-8 mx-auto mb-2 ${achievement.color} hover:text-green-600 hover:scale-125 transition-all duration-500`}
                />
                <div
                  className={`text-2xl font-bold ${achievement.color} hover:text-green-600 transition-colors duration-500`}
                >
                  {achievement.number}
                </div>
                <div className="text-sm text-muted-foreground hover:text-green-600 transition-colors duration-500">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <Card className="h-full hover:bg-green-50 hover:border-green-300 hover:shadow-2xl hover:shadow-green-500/25 hover:scale-105 transition-all duration-700 ease-out group cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-pea-green/10 rounded-lg flex items-center justify-center group-hover:bg-green-200 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-green-500/30 transition-all duration-600">
                        <feature.icon className="h-6 w-6 text-pea-green group-hover:text-green-700 group-hover:scale-125 transition-all duration-500" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-green-700 transition-colors duration-500">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 group-hover:text-green-600 transition-colors duration-500">
                        {feature.description}
                      </p>
                      <div className="w-full h-32 rounded-lg overflow-hidden group-hover:shadow-lg group-hover:shadow-green-500/20">
                        <img
                          src={feature.image || "/placeholder.svg"}
                          alt={feature.title}
                          className="w-full h-full object-cover hover:scale-115 hover:brightness-110 transition-all duration-700 ease-out"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-8">Nossos Valores</h3>
          <div className="max-w-md mx-auto">
            <motion.div
              key={currentValue}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-xl bg-white shadow-lg hover:bg-green-50 hover:shadow-2xl hover:shadow-green-500/25 hover:scale-110 hover:border-green-300 border border-transparent transition-all duration-700 ease-out cursor-pointer"
            >
              <div
                className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${values[currentValue].color} hover:bg-green-200 hover:text-green-700 hover:scale-125 hover:shadow-lg hover:shadow-green-500/30 transition-all duration-600`}
              >
                {(() => {
                  const IconComponent = values[currentValue].icon
                  return <IconComponent className="h-8 w-8 hover:scale-110 transition-transform duration-400" />
                })()}
              </div>
              <h4 className="text-xl font-bold mb-3 hover:text-green-700 transition-colors duration-500">
                {values[currentValue].title}
              </h4>
              <p className="text-muted-foreground hover:text-green-600 transition-colors duration-500">
                {values[currentValue].description}
              </p>
            </motion.div>
            <div className="flex justify-center gap-2 mt-6">
              {values.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentValue(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-500 hover:scale-200 hover:shadow-lg hover:shadow-green-500/40 ${
                    index === currentValue
                      ? "bg-pea-green scale-125 shadow-lg shadow-green-500/40"
                      : "bg-gray-300 hover:bg-green-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
