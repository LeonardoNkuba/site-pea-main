"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { GraduationCap, Building2, Users, Heart, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"

const opportunities = {
  universities: [
    {
      title: "Parcerias Acadêmicas",
      description: "Integração de currículos e programas de extensão",
      benefits: ["Modernização curricular", "Laboratórios compartilhados", "Intercâmbio estudantil"],
    },
    {
      title: "Pesquisa e Inovação",
      description: "Projetos conjuntos de pesquisa aplicada",
      benefits: ["Financiamento de projetos", "Publicações científicas", "Transferência tecnológica"],
    },
  ],
  companies: [
    {
      title: "Programa de Estágios",
      description: "Acesso a talentos qualificados e motivados",
      benefits: ["Pipeline de talentos", "Projetos inovadores", "Responsabilidade social"],
    },
    {
      title: "Consultoria Estudantil",
      description: "Soluções criativas para desafios empresariais",
      benefits: ["Custos reduzidos", "Perspectivas frescas", "Networking jovem"],
    },
  ],
  government: [
    {
      title: "Políticas Públicas",
      description: "Desenvolvimento de políticas baseadas em evidências",
      benefits: ["Dados e pesquisas", "Implementação local", "Impacto mensurável"],
    },
    {
      title: "Desenvolvimento Regional",
      description: "Programas de desenvolvimento comunitário",
      benefits: ["Capacitação local", "Sustentabilidade", "Inclusão social"],
    },
  ],
  community: [
    {
      title: "Voluntariado Estudantil",
      description: "Projetos de impacto social direto",
      benefits: ["Educação comunitária", "Saúde preventiva", "Desenvolvimento local"],
    },
    {
      title: "Empreendedorismo Social",
      description: "Apoio a iniciativas comunitárias",
      benefits: ["Microcrédito", "Mentoria", "Rede de apoio"],
    },
  ],
}

const partners = [
  { name: "Universidade Agostinho Neto", logo: "/generic-university-logo.png" },
  { name: "Universidade Católica de Angola", logo: "/generic-university-logo.png" },
  { name: "Sonangol", logo: "/sonangol-logo.png" },
  { name: "BAI", logo: "/abstract-bank-logo.png" },
  { name: "Ministério da Educação", logo: "/generic-education-logo.png" },
  { name: "UNICEF Angola", logo: "/unicef-logo.png" },
]

export function OpportunitiesSection() {
  return (
    <section id="opportunities" className="py-20 scroll-mt-20">
      <span id="partners" className="block -mt-24 pt-24" />
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Oportunidades & Parceiros
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Conectamos diferentes setores da sociedade para criar um ecossistema de desenvolvimento sustentável e
            transformação social.
          </p>
        </motion.div>

        <Tabs defaultValue="opportunities" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger
              value="opportunities"
              className="hover:bg-green-100 hover:text-green-700 hover:scale-105 transition-all duration-500 ease-out transform"
            >
              Oportunidades
            </TabsTrigger>
            <TabsTrigger
              value="partners"
              className="hover:bg-green-100 hover:text-green-700 hover:scale-105 transition-all duration-500 ease-out transform"
            >
              Parceiros
            </TabsTrigger>
          </TabsList>

          <TabsContent value="opportunities">
            <Tabs defaultValue="universities" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
                <TabsTrigger
                  value="universities"
                  className="flex items-center gap-2 hover:bg-green-100 hover:text-green-700 hover:scale-105 transition-all duration-500 ease-out transform"
                >
                  <GraduationCap className="h-4 w-4" />
                  Universidades
                </TabsTrigger>
                <TabsTrigger
                  value="companies"
                  className="flex items-center gap-2 hover:bg-green-100 hover:text-green-700 hover:scale-105 transition-all duration-500 ease-out transform"
                >
                  <Building2 className="h-4 w-4" />
                  Empresas
                </TabsTrigger>
                <TabsTrigger
                  value="government"
                  className="flex items-center gap-2 hover:bg-green-100 hover:text-green-700 hover:scale-105 transition-all duration-500 ease-out transform"
                >
                  <Users className="h-4 w-4" />
                  Governo
                </TabsTrigger>
                <TabsTrigger
                  value="community"
                  className="flex items-center gap-2 hover:bg-green-100 hover:text-green-700 hover:scale-105 transition-all duration-500 ease-out transform"
                >
                  <Heart className="h-4 w-4" />
                  Comunidade
                </TabsTrigger>
              </TabsList>

              {Object.entries(opportunities).map(([key, items]) => (
                <TabsContent key={key} value={key}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {items.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Card className="h-full hover:bg-green-50 hover:border-green-300 hover:shadow-xl hover:shadow-green-500/20 hover:scale-105 transition-all duration-700 ease-out transform cursor-pointer">
                          <CardHeader>
                            <CardTitle className="text-xl text-primary hover:text-green-600 transition-colors duration-500">
                              {item.title}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground mb-4 hover:text-green-600 transition-colors duration-500">
                              {item.description}
                            </p>
                            <div className="space-y-2">
                              <h4 className="font-semibold text-foreground">Benefícios:</h4>
                              <ul className="space-y-1">
                                {item.benefits.map((benefit, i) => (
                                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                    {benefit}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <Button className="w-full mt-4 bg-primary hover:bg-green-600 hover:shadow-lg hover:shadow-green-500/25 hover:scale-105 transition-all duration-500 ease-out transform">
                              Saiba Mais
                              <ExternalLink className="ml-2 h-4 w-4" />
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </TabsContent>

          <TabsContent value="partners">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-center text-2xl">Nossos Parceiros Atuais</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {partners.map((partner, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center p-4 grayscale hover:grayscale-0 hover:scale-110 hover:bg-green-50 hover:shadow-lg hover:shadow-green-500/20 rounded-lg transition-all duration-700 ease-out transform cursor-pointer"
                      >
                        <img src={partner.logo || "/placeholder.svg"} alt={partner.name} className="max-h-12 w-auto" />
                      </motion.div>
                    ))}
                  </div>
                  <div className="text-center mt-8">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-2 border-primary hover:bg-green-600 hover:text-white hover:border-green-600 hover:shadow-lg hover:shadow-green-500/25 hover:scale-105 transition-all duration-500 ease-out transform bg-transparent"
                    >
                      Torne-se um Parceiro
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
