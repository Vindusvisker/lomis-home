'use client'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { cn } from '@/utilities/ui'

interface FaqHeroProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export default function FaqHero({ searchQuery, setSearchQuery }: FaqHeroProps) {
  return (
    <section className="min-h-auto bg-white pt-32 pb-20">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-10">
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
            <span className="text-gray-900 font-medium">Ofte Stilte Spørsmål</span>
          </motion.div>

          {/* Main Heading */}
          <div>
            <motion.span
              className="inline-block text-sm font-semibold text-orange-600 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              SUPPORT
            </motion.span>
            <motion.h1
              className="lg:text-7xl md:text-6xl text-5xl font-semibold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Ofte Stilte{' '}
              <span className="bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">
                Spørsmål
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
            Finn svar på de vanligste spørsmålene om våre tjenester, priser og teknisk support.
            Brukt søket under for å finne det du leter etter.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Søk etter spørsmål..."
                className={cn(
                  'w-full h-14 pl-12 pr-4 rounded-xl border-2 border-gray-200',
                  'focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20',
                  'text-gray-900 placeholder:text-gray-400',
                  'transition-all duration-200',
                  'bg-white shadow-sm hover:shadow-md',
                )}
              />
            </div>
            {searchQuery && (
              <motion.div
                className="mt-3 text-sm text-gray-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Søker etter: <span className="font-medium text-gray-900">{searchQuery}</span>
              </motion.div>
            )}
          </motion.div>

          {/* Stats or Quick Links */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-8 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="text-center">
              <div className="text-3xl font-semibold text-gray-900">11</div>
              <div className="text-sm text-gray-600">Artikler</div>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div className="text-center">
              <div className="text-3xl font-semibold text-gray-900">3</div>
              <div className="text-sm text-gray-600">Kategorier</div>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div className="text-center">
              <div className="text-3xl font-semibold text-gray-900">24/7</div>
              <div className="text-sm text-gray-600">Support tilgjengelig</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
