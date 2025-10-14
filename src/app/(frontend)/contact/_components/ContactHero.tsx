'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function ContactHero() {
  return (
    <section className="min-h-auto bg-white pt-32 pb-10">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-10">
        <div className="text-center space-y-6">
          {/* Breadcrumb */}
          <motion.div
            className="flex items-center justify-center gap-2 text-sm text-gray-600"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="hover:text-orange-600 transition-colors">
              Hjem
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Kontakt</span>
          </motion.div>

          {/* Main Heading */}
          <div>
            <motion.span
              className="inline-block text-sm font-semibold text-orange-600 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              LA OSS TA EN UFORPLIKTET PRAT
            </motion.span>
            <motion.h1
              className="lg:text-7xl md:text-6xl text-5xl font-semibold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Book en{' '}
              <span className="bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">
                Samtale
              </span>
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Velg et tidspunkt som passer deg, eller kontakt oss direkte via e-post eller telefon.
          </motion.p>

          {/* Response Time */}
          <motion.div
            className="flex items-center justify-center gap-2 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-gray-600">
              Vanlig møtetid på ca{' '}
              <span className="font-semibold text-gray-900">15-30 minutter</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
