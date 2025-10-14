'use client'
import React from 'react'
import { Poppins } from 'next/font/google'
import { motion } from 'framer-motion'
import {
  Palette,
  Smartphone,
  Zap,
  Search,
  Code,
  ArrowRight,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'
import PricingSection from '@/app/(frontend)/home/_components/Pricing'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

const features = [
  {
    icon: Palette,
    title: 'Moderne Design',
    description: 'Rent, profesjonelt design som gjenspeiler din merkevare og skiller deg ut fra konkurrentene.',
  },
  {
    icon: Smartphone,
    title: 'Responsivt',
    description: 'Perfekt visning på alle enheter - mobil, tablet og desktop. Over 70% av trafikken kommer fra mobil.',
  },
  {
    icon: Zap,
    title: 'Lynraske Nettsider',
    description: 'Optimalisert ytelse som gir raskere lastetider og bedre brukeropplevelse.',
  },
  {
    icon: Search,
    title: 'SEO-Optimalisert',
    description: 'Bygget for å rangere høyt på Google med teknisk SEO innebygd fra starten.',
  },
  {
    icon: Code,
    title: 'Moderne Teknologi',
    description: 'Bygget med Next.js og Payload CMS - framtidens teknologi for skalerbare nettsider.',
  },
  {
    icon: Sparkles,
    title: 'Enkel å Administrere',
    description: 'Intuitivt CMS hvor du enkelt kan oppdatere innhold uten teknisk kunnskap.',
  },
]


export default function WebdesignPage() {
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
              <a href="/services" className="hover:text-orange-600 transition-colors">
                Tjenester
              </a>
              <span>/</span>
              <span className="text-gray-900 font-medium">Nettdesign</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold text-orange-600 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                NETTDESIGN
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-gray-900 mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Profesjonelle nettsider som{' '}
                <span className="bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">
                  konverterer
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
              Vi designer og utvikler moderne, responsive nettsider som er bygget for å vokse med din bedrift.
              Rask levering, god pris, og kvalitet du kan stole på.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Dette får du med vårt nettdesign
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Alt du trenger for en profesjonell nettside som leverer resultater
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  className="p-6 rounded-xl bg-white border border-gray-200 hover:border-orange-500 hover:shadow-lg transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-orange-50 mb-4">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />
    </div>
  )
}
