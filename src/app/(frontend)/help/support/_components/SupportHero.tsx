'use client'
import { motion } from 'framer-motion'

export default function SupportHero() {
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
            <span className="text-foreground font-medium">Support</span>
          </motion.div>

          {/* Main Heading */}
          <div>
            <motion.span
              className="inline-block text-sm font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              VI ER HER FOR DEG
            </motion.span>
            <motion.h1
              className="lg:text-7xl md:text-6xl text-5xl font-semibold text-foreground mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Kontakt Support
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Vårt supportteam er klare til å hjelpe deg. Send oss en melding, så svarer vi så raskt
            som mulig.
          </motion.p>

          {/* Response Time */}
          <motion.div
            className="flex items-center justify-center gap-2 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-muted-foreground">
              Gjennomsnittlig responstid: <span className="font-semibold text-foreground">2-4 timer</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
