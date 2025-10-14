'use client'
import React, { useEffect } from 'react'
import { Poppins } from 'next/font/google'
import { useTheme } from '@/providers/Theme'
import { motion } from 'framer-motion'
import { MessageCircle, BookOpen, HelpCircle, ArrowRight, Search, Mail } from 'lucide-react'
import Link from 'next/link'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

const helpCategories = [
  {
    title: 'Ofte Stilte Spørsmål',
    description: 'Finn svar på de vanligste spørsmålene om våre tjenester, priser og teknisk support.',
    icon: HelpCircle,
    href: '/help/faq',
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
    stats: '11 artikler',
  },
  {
    title: 'Support',
    description: 'Kontakt vårt supportteam for personlig hjelp med din nettside eller tekniske spørsmål.',
    icon: MessageCircle,
    href: '/help/support',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    stats: '24/7 tilgjengelig',
  },
  {
    title: 'Dokumentasjon',
    description: 'Utforsk vår komplette dokumentasjon for å lære alt om plattformen og funksjoner.',
    icon: BookOpen,
    href: '/help/documentation',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    stats: 'Kommer snart',
  },
]

export default function HelpPage() {
  const { setTheme } = useTheme()

  useEffect(() => {
    // Force light theme on help page
    setTheme('light')
  }, [setTheme])

  return (
    <div className={poppins.className}>
      {/* Hero Section */}
      <section className="min-h-auto pt-32 pb-20">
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
              <span className="text-gray-900 font-medium">Hjelp</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold text-orange-600 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                HJELPESENTER
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-gray-900 mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Hvordan kan vi{' '}
                <span className="bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">
                  hjelpe deg?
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
              Velkommen til vårt hjelpesenter. Her finner du svar på spørsmål, support og dokumentasjon
              for å få mest mulig ut av din nettside.
            </motion.p>

            {/* Quick Search */}
            <motion.div
              className="max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link href="/help/faq" className="block">
                <div className="relative group cursor-pointer">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-orange-500 transition-colors" size={20} />
                  <div className="w-full h-14 pl-12 pr-4 rounded-xl border-2 border-gray-200 group-hover:border-orange-500 transition-all bg-white shadow-sm group-hover:shadow-md flex items-center text-gray-400 group-hover:text-gray-600">
                    Søk i FAQ...
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <div className="grid md:grid-cols-3 gap-8">
            {helpCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.15 }}
                >
                  <Link href={category.href}>
                    <div className="group h-full p-8 rounded-2xl bg-white border-2 border-gray-200 hover:border-transparent hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                      {/* Gradient border on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
                      <div className="absolute inset-[2px] bg-white rounded-2xl -z-10" />

                      {/* Icon */}
                      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${category.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-7 h-7 ${category.iconColor}`} />
                      </div>

                      {/* Content */}
                      <h3 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-orange-600 group-hover:to-red-600 transition-all">
                        {category.title}
                      </h3>
                      <p className="text-gray-600 text-base leading-relaxed mb-6">
                        {category.description}
                      </p>

                      {/* Stats */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-500">{category.stats}</span>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="py-20 bg-neutral-50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="text-center space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900">
              Trenger du umiddelbar hjelp?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Vårt supportteam er klare til å hjelpe deg med alle dine spørsmål.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a
                href="/help/support"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-white bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 group"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Kontakt Support
              </a>
              <a
                href="mailto:support@nett-stillaset.no"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-gray-900 border-2 border-gray-200 hover:border-orange-500 hover:bg-orange-50 transition-all group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Send e-post
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
