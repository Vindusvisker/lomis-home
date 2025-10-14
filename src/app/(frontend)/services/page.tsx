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
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
    features: ['Responsivt design', 'SEO-optimalisert', 'Hurtig levering'],
  },
  {
    title: 'Drift og Vedlikehold',
    description: 'Hold nettsiden din oppdatert, sikker og rask med vår månedlige driftsløsning.',
    icon: Wrench,
    href: '/services/maintenance',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    features: ['Oppdateringer', 'Sikkerhet', 'Support'],
  },
  {
    title: 'Tilleggstjenester',
    description: 'Utvid funksjonaliteten med våre tilleggstjenester som booking, e-handel og mer.',
    icon: Puzzle,
    href: '/services/add-ons',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    features: ['Booking', 'E-handel', 'Integrasjoner'],
  },
  {
    title: 'Bli Reseller',
    description: 'Selg våre tjenester til dine kunder og tjen provisjon på hvert salg.',
    icon: Users,
    href: '/services/reseller',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600',
    features: ['Høy provisjon', 'Full support', 'Marketing-materiell'],
  },
]

export default function ServicesPage() {
  return (
    <div className={poppins.className}>
      {/* Hero Section */}
      <section className="min-h-auto pt-32 pb-5 bg-white">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <div className="text-center space-y-8">
            {/* Breadcrumb */}
            <motion.div
              className="flex items-center justify-center gap-2 text-sm text-gray-600"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <a href="/" className="hover:text-orange-600 transition-colors">
                Hjem
              </a>
              <span>/</span>
              <span className="text-gray-900 font-medium">Tjenester</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold text-orange-600 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                VÅRE TJENESTER
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-gray-900 mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Alt du trenger for en{' '}
                <span className="bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">
                  vellykket nettside
                </span>
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              className="text-gray-600 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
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
      <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.15 }}
                >
                  <Link href={service.href} className="block h-full">
                    <div className="group relative h-full p-8 lg:p-10 rounded-3xl bg-white border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
                      {/* Animated gradient background on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                      {/* Decorative blob */}
                      <div className={`absolute -right-12 -top-12 w-48 h-48 rounded-full bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-3xl transition-all duration-700`} />

                      <div className="relative z-10">
                        {/* Icon with enhanced styling */}
                        <div className="mb-6 flex items-center justify-between">
                          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${service.bgColor} shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300`}>
                            <Icon className={`w-8 h-8 ${service.iconColor}`} />
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <ArrowRight className={`w-6 h-6 ${service.iconColor} group-hover:translate-x-1 transition-transform`} />
                          </div>
                        </div>

                        {/* Content */}
                        <h3 className={`text-3xl font-bold text-gray-900 mb-4 group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:text-transparent ${service.color} transition-all duration-300`}>
                          {service.title}
                        </h3>
                        <p className="text-gray-600 text-base leading-relaxed mb-6">
                          {service.description}
                        </p>

                        {/* Features with enhanced styling */}
                        <div className="space-y-3">
                          {service.features.map((feature) => (
                            <div key={feature} className="flex items-center gap-3">
                              <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                              <span className="text-sm font-medium text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* Bottom accent line */}
                        <div className={`mt-8 h-1 w-0 group-hover:w-full bg-gradient-to-r ${service.color} transition-all duration-500 rounded-full`} />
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
