'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Combobox,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxInput,
  ComboboxList,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
} from '@/components/ui/combobox'
import { getComboboxData } from '@/lib/search-data/help-search'

export default function FaqHero() {
  const router = useRouter()
  const searchData = getComboboxData()

  const handleSearchSelect = (value: string) => {
    const selectedItem = searchData.find((item) => item.value === value)
    if (selectedItem?.url) {
      router.push(selectedItem.url)
    }
  }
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
            <Link href="/" className="hover:text-orange-600 transition-colors">
              Hjem
            </Link>
            <span>/</span>
            <Link href="/help" className="hover:text-orange-600 transition-colors">
              Hjelp
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">FAQ</span>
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
            <Combobox data={searchData} type="artikkel" onValueChange={handleSearchSelect}>
              <ComboboxTrigger className="w-full h-14 justify-start text-left font-normal text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                Søk i FAQ, Support og Dokumentasjon...
              </ComboboxTrigger>
              <ComboboxContent popoverOptions={{ className: 'w-[var(--radix-popover-trigger-width)]' }}>
                <ComboboxInput placeholder="Skriv for å søke..." />
                <ComboboxList className="max-h-[400px]">
                  <ComboboxEmpty>
                    <div className="text-center py-6 text-sm text-gray-600">
                      <p>Ingen resultater funnet.</p>
                      <p className="mt-2">Prøv å søke med andre søkeord.</p>
                    </div>
                  </ComboboxEmpty>
                  <ComboboxGroup heading="FAQ & Hjelp">
                    {searchData.map((item) => (
                      <ComboboxItem
                        key={item.value}
                        value={item.value}
                        keywords={[item.searchTerms || item.label.toLowerCase()]}
                      >
                        <div className="flex flex-col gap-1 py-1">
                          <span className="font-medium text-sm leading-tight">{item.label}</span>
                          {item.description && (
                            <span className="text-xs text-gray-500 line-clamp-1">
                              {item.description}
                            </span>
                          )}
                        </div>
                      </ComboboxItem>
                    ))}
                  </ComboboxGroup>
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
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
