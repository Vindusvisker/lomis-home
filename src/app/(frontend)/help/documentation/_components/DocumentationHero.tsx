'use client'
import { motion } from 'framer-motion'

export default function DocumentationHero() {
  return (
    <section className="min-h-auto bg-background pt-32 pb-16">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-10">
        <div className="text-center space-y-6">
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
            <a href="/help" className="hover:text-primary transition-colors">
              Hjelp
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">Dokumentasjon</span>
          </motion.div>

          {/* Main Heading */}
          <div>
            <motion.span
              className="inline-block text-sm font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              LÆRINGSRESSURSER
            </motion.span>
            <motion.h1
              className="lg:text-7xl md:text-6xl text-5xl font-semibold text-foreground mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Dokumentasjon & Guider
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Utforsk våre omfattende guider og lær alt om hvordan du får mest mulig ut av din
            nettside.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
