'use client'
import React from 'react'
import { Poppins } from 'next/font/google'
import { motion } from 'framer-motion'
import { Palette, Wrench, Puzzle, Users, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

const services = [
  {
    title: 'Nettdesign',
    description: 'Profesjonelle nettsider skreddersydd for din bedrift. Moderne design som konverterer besøkende til kunder.',
    icon: Palette,
    href: '/services/webdesign',
    features: ['Responsivt design', 'SEO-optimalisert', 'Hurtig levering'],
  },
  {
    title: 'Drift og Vedlikehold',
    description: 'Hold nettsiden din oppdatert, sikker og rask med vår månedlige driftsløsning.',
    icon: Wrench,
    href: '/services/maintenance',
    features: ['Oppdateringer', 'Sikkerhet', 'Support'],
  },
  {
    title: 'Tilleggstjenester',
    description: 'Utvid funksjonaliteten med våre tilleggstjenester som booking, e-handel og mer.',
    icon: Puzzle,
    href: '/services/add-ons',
    features: ['Booking', 'E-handel', 'Integrasjoner'],
  },
  {
    title: 'Bli Reseller',
    description: 'Selg våre tjenester til dine kunder og tjen provisjon på hvert salg.',
    icon: Users,
    href: '/services/reseller',
    features: ['Høy provisjon', 'Full support', 'Marketing-materiell'],
  },
]

export default function ServicesPage() {
  return (
    <div className={poppins.className}>
      {/* Hero Section */}
      <section className="min-h-auto pt-32 pb-5 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <div className="text-center space-y-8">
            {/* Breadcrumb */}
            <motion.div
              className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <a href="/" className="hover:text-primary transition-colors">
                Hjem
              </a>
              <span>/</span>
              <span className="text-foreground font-medium">Tjenester</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                VÅRE TJENESTER
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-foreground mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Alt du trenger for en vellykket nettside
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Fra design og utvikling til drift og vedlikehold, vi tilbyr komplette løsninger
              for din digitale tilstedeværelse.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.15 }}
                >
                  <Link href={service.href} className="block h-full group">
                    <div className="relative h-full p-10 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors duration-200">
                      <div className="flex items-start justify-between mb-6">
                        <div className="p-3 rounded-xl bg-primary/10">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <ArrowRight className="w-5 h-5 text-foreground/20 group-hover:text-primary transition-colors duration-200" />
                      </div>

                      <h3 className="text-2xl font-semibold text-foreground mb-3">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <span key={feature} className="px-2 py-1 rounded-md bg-secondary/50 text-xs text-foreground/70">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
