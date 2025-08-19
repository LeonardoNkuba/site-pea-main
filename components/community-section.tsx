"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Calendar, Users, TrendingUp, ExternalLink, Star, Quote } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

const newsItems = [
  {
    title: "Lançamento do Bootcamp de Tecnologia 2024",
    excerpt: "Inscrições abertas para o maior bootcamp de programação de Angola...",
    date: "15 Nov 2024",
    category: "Tecnologia",
    image: "/coding-bootcamp-students.png",
  },
  {
    title: "Parceria com Universidade Agostinho Neto",
    excerpt: "Nova parceria estratégica para modernização curricular...",
    date: "10 Nov 2024",
    category: "Parcerias",
    image: "/university-partnership-signing.png",
  },
  {
    title: "Hackathon de Inovação Social",
    excerpt: "Jovens desenvolvem soluções para desafios comunitários...",
    date: "5 Nov 2024",
    category: "Eventos",
    image: "/hackathon-event.png",
  },
  {
    title: "Workshop de Empreendedorismo Jovem",
    excerpt: "Capacitação em gestão e desenvolvimento de negócios...",
    date: "1 Nov 2024",
    category: "Formação",
    image: "/youth-entrepreneurship-workshop.png",
  },
]

const upcomingEvents = [
  {
    title: "Feira de Projetos PEA 2024",
    date: "20 Dez 2024",
    location: "Luanda",
    description: "Exposição dos melhores projetos desenvolvidos pelos participantes",
    image: "/project-fair-exhibition.png",
    attendees: 500,
  },
  {
    title: "Workshop: Metodologias Ágeis",
    date: "15 Dez 2024",
    location: "Online",
    description: "Aprenda as melhores práticas de gestão de projetos",
    image: "/agile-online-workshop.png",
    attendees: 150,
  },
  {
    title: "Mentoria Coletiva: Startups",
    date: "10 Dez 2024",
    location: "Benguela",
    description: "Sessão de mentoria para jovens empreendedores",
    image: "/startup-mentoring-session.png",
    attendees: 80,
  },
]

const testimonials = [
  {
    name: "Maria Santos",
    role: "Desenvolvedora Full-Stack",
    company: "TechAngola",
    content: "O PEA transformou minha carreira. Saí do bootcamp direto para uma posição sênior!",
    image: "/student-avatar.png",
    rating: 5,
  },
  {
    name: "João Mukendi",
    role: "Fundador",
    company: "AgriTech Solutions",
    content: "Através do PEA consegui desenvolver minha startup e impactar a agricultura em Angola.",
    image: "/entrepreneur-testimonial.png",
    rating: 5,
  },
  {
    name: "Ana Ferreira",
    role: "Estudante de Medicina",
    company: "Universidade Agostinho Neto",
    content: "Os laboratórios de inovação do PEA me permitiram criar soluções para a saúde pública.",
    image: "/medical-student-testimonial.png",
    rating: 5,
  },
]

const forumTopics = [
  {
    title: "Tecnologia e Inovação",
    description: "Discussões sobre as últimas tendências tecnológicas",
    members: 1250,
    posts: 3420,
    icon: TrendingUp,
  },
  {
    title: "Empreendedorismo",
    description: "Compartilhe ideias e experiências empresariais",
    members: 890,
    posts: 2150,
    icon: Users,
  },
  {
    title: "Desenvolvimento Profissional",
    description: "Dicas de carreira e networking",
    members: 2100,
    posts: 5680,
    icon: Calendar,
  },
  {
    title: "Impacto Social",
    description: "Projetos e iniciativas comunitárias",
    members: 650,
    posts: 1340,
    icon: MessageSquare,
  },
]

export function CommunitySection() {
  const [activeTab, setActiveTab] = useState("feed")
  const [currentNews, setCurrentNews] = useState(0)
  const [currentEvent, setCurrentEvent] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    if (activeTab === "feed") {
      const timer = setInterval(() => {
        setCurrentNews((prev) => (prev + 1) % newsItems.length)
      }, 4000)
      return () => clearInterval(timer)
    }
  }, [activeTab])

  useEffect(() => {
    if (activeTab === "eventos") {
      const timer = setInterval(() => {
        setCurrentEvent((prev) => (prev + 1) % upcomingEvents.length)
      }, 3000)
      return () => clearInterval(timer)
    }
  }, [activeTab])

  useEffect(() => {
    if (activeTab === "depoimentos") {
      const timer = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
      }, 5000)
      return () => clearInterval(timer)
    }
  }, [activeTab])

  return (
    <section id="community" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">Comunidade e Feed</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Mantenha-se atualizado com as últimas novidades e participe das discussões que moldam o futuro da educação
            em Angola.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {[
              { id: "feed", label: "Feed de Notícias", icon: MessageSquare },
              { id: "eventos", label: "Próximos Eventos", icon: Calendar },
              { id: "depoimentos", label: "Depoimentos", icon: Star },
              { id: "forum", label: "Fóruns", icon: Users },
            ].map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "outline"}
                onClick={() => setActiveTab(tab.id)}
                className={`hover:scale-110 hover:shadow-lg hover:shadow-green-500/25 transition-all duration-600 ease-out transform ${
                  activeTab === tab.id
                    ? "bg-pea-green hover:bg-green-600 shadow-lg shadow-green-500/20"
                    : "hover:bg-green-100 hover:border-green-400 hover:text-green-700"
                }`}
              >
                <tab.icon className="mr-2 h-4 w-4 hover:scale-125 transition-transform duration-400" />
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === "feed" && (
              <motion.div
                key="feed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="lg:col-span-2">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentNews}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Card className="hover:bg-green-50 hover:border-green-300 hover:shadow-2xl hover:shadow-green-500/25 hover:scale-[1.03] transition-all duration-700 ease-out overflow-hidden group cursor-pointer">
                          <CardContent className="p-0">
                            <div className="flex flex-col md:flex-row">
                              <div className="md:w-1/2 overflow-hidden">
                                <img
                                  src={newsItems[currentNews].image || "/placeholder.svg"}
                                  alt={newsItems[currentNews].title}
                                  className="w-full h-64 md:h-full object-cover group-hover:scale-115 group-hover:brightness-110 transition-all duration-700 ease-out"
                                />
                              </div>
                              <div className="md:w-1/2 p-8">
                                <div className="flex items-center gap-2 mb-4">
                                  <span className="text-xs bg-pea-green/10 text-pea-green px-3 py-1 rounded-full font-medium group-hover:bg-green-600 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                                    {newsItems[currentNews].category}
                                  </span>
                                  <span className="text-xs text-muted-foreground group-hover:text-green-600 transition-colors duration-500">
                                    {newsItems[currentNews].date}
                                  </span>
                                </div>
                                <h3 className="font-heading text-2xl font-bold text-foreground mb-4 group-hover:text-green-700 transition-colors duration-500">
                                  {newsItems[currentNews].title}
                                </h3>
                                <p className="text-muted-foreground mb-6 group-hover:text-green-600 transition-colors duration-500">
                                  {newsItems[currentNews].excerpt}
                                </p>
                                <Button className="bg-pea-yellow hover:bg-green-600 hover:text-white hover:shadow-lg hover:shadow-green-500/25 hover:scale-110 text-gray-900 transition-all duration-600 ease-out transform">
                                  Ler Mais
                                  <ExternalLink className="ml-2 h-4 w-4 hover:translate-x-1 transition-transform duration-400" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </AnimatePresence>
                    <div className="flex justify-center gap-2 mt-4">
                      {newsItems.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentNews(index)}
                          className={`w-2 h-2 rounded-full transition-all duration-500 hover:scale-200 hover:shadow-lg hover:shadow-green-500/40 ${
                            index === currentNews
                              ? "bg-pea-green scale-125 shadow-lg shadow-green-500/40"
                              : "bg-gray-300 hover:bg-green-400"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "eventos" && (
              <motion.div
                key="eventos"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentEvent}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl mx-auto"
                  >
                    <Card className="overflow-hidden shadow-lg hover:shadow-xl hover:shadow-green-500/25 hover:scale-105 transition-all duration-700 ease-out group">
                      <div className="relative overflow-hidden">
                        <img
                          src={upcomingEvents[currentEvent].image || "/placeholder.svg"}
                          alt={upcomingEvents[currentEvent].title}
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute top-4 right-4 bg-pea-yellow text-gray-900 px-3 py-1 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-400">
                          {upcomingEvents[currentEvent].attendees} participantes
                        </div>
                      </div>
                      <CardContent className="p-8">
                        <div className="text-center">
                          <h3 className="font-heading text-2xl font-bold mb-2 group-hover:text-green-700 transition-colors duration-500">
                            {upcomingEvents[currentEvent].title}
                          </h3>
                          <div className="flex justify-center items-center gap-4 text-muted-foreground mb-4 group-hover:text-green-600 transition-colors duration-500">
                            <span>{upcomingEvents[currentEvent].date}</span>
                            <span>•</span>
                            <span>{upcomingEvents[currentEvent].location}</span>
                          </div>
                          <p className="text-muted-foreground mb-6 group-hover:text-green-600 transition-colors duration-500">
                            {upcomingEvents[currentEvent].description}
                          </p>
                          <Button className="bg-pea-green hover:bg-green-600 hover:shadow-xl hover:shadow-green-500/30 hover:scale-110 transition-all duration-700 ease-out transform">
                            Inscrever-se
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatePresence>
                <div className="flex justify-center gap-2 mt-6">
                  {upcomingEvents.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentEvent(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-500 hover:scale-200 hover:shadow-lg hover:shadow-green-500/40 ${
                        index === currentEvent
                          ? "bg-pea-green scale-125 shadow-lg shadow-green-500/40"
                          : "bg-gray-300 hover:bg-green-400"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "depoimentos" && (
              <motion.div
                key="depoimentos"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl mx-auto"
                  >
                    <Card className="text-center p-8 shadow-lg hover:shadow-xl hover:shadow-green-500/25 hover:scale-105 transition-all duration-700 ease-out group">
                      <CardContent className="p-0">
                        <Quote className="h-12 w-12 text-pea-green mx-auto mb-6 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-600" />
                        <p className="text-lg text-muted-foreground mb-6 italic group-hover:text-green-600 transition-colors duration-500">
                          "{testimonials[currentTestimonial].content}"
                        </p>
                        <div className="flex justify-center mb-4">
                          {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="h-5 w-5 text-pea-yellow fill-current hover:scale-125 transition-transform duration-500"
                            />
                          ))}
                        </div>
                        <div className="flex items-center justify-center gap-4">
                          <img
                            src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                            alt={testimonials[currentTestimonial].name}
                            className="w-16 h-16 rounded-full object-cover hover:scale-110 transition-transform duration-600"
                          />
                          <div className="text-left">
                            <h4 className="font-semibold group-hover:text-green-700 transition-colors duration-500">
                              {testimonials[currentTestimonial].name}
                            </h4>
                            <p className="text-sm text-muted-foreground group-hover:text-green-600 transition-colors duration-500">
                              {testimonials[currentTestimonial].role}
                            </p>
                            <p className="text-sm text-pea-green group-hover:text-green-600 transition-colors duration-500">
                              {testimonials[currentTestimonial].company}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatePresence>
                <div className="flex justify-center gap-2 mt-6">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-500 hover:scale-200 hover:shadow-lg hover:shadow-green-500/40 ${
                        index === currentTestimonial
                          ? "bg-pea-green scale-125 shadow-lg shadow-green-500/40"
                          : "bg-gray-300 hover:bg-green-400"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "forum" && (
              <motion.div
                key="forum"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {forumTopics.map((topic, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                  >
                    <Card className="hover:bg-green-50 hover:border-green-300 hover:shadow-xl hover:shadow-green-500/25 hover:scale-105 transition-all duration-700 ease-out cursor-pointer h-full group">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-pea-green/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-green-500/30 transition-all duration-600">
                            <topic.icon className="h-6 w-6 text-pea-green group-hover:text-green-700 group-hover:scale-125 transition-all duration-500" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground mb-2 group-hover:text-green-700 transition-colors duration-500">
                              {topic.title}
                            </h4>
                            <p className="text-muted-foreground text-sm mb-3 group-hover:text-green-600 transition-colors duration-500">
                              {topic.description}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground group-hover:text-green-600 transition-colors duration-500">
                              <span>{topic.members.toLocaleString()} membros</span>
                              <span>{topic.posts.toLocaleString()} posts</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
                <div className="md:col-span-2 text-center mt-8">
                  <Button
                    size="lg"
                    className="bg-pea-green hover:bg-green-600 hover:shadow-xl hover:shadow-green-500/30 hover:scale-110 transition-all duration-700 ease-out transform"
                  >
                    Participar da Comunidade
                    <MessageSquare className="ml-2 h-4 w-4 hover:scale-125 transition-transform duration-400" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
