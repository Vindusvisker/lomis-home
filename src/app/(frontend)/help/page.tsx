'use client'
import React from 'react'
import { Poppins } from 'next/font/google'
import { motion } from 'framer-motion'
import { MessageCircle, BookOpen, HelpCircle, ArrowRight, Mail } from 'lucide-react'
import Link from 'next/link'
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
import { useRouter } from 'next/navigation'
import { getComboboxData } from '@/lib/search-data/help-search'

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
    stats: '11 artikler',
  },
  {
    title: 'Support',
    description: 'Kontakt vårt supportteam for personlig hjelp med din nettside eller tekniske spørsmål.',
    icon: MessageCircle,
    href: '/help/support',
    stats: '24/7 tilgjengelig',
  },
  {
    title: 'Dokumentasjon',
    description: 'Utforsk vår komplette dokumentasjon for å lære alt om plattformen og funksjoner.',
    icon: BookOpen,
    href: '/help/documentation',
    stats: 'Kommer snart',
  },
]

export default function HelpPage() {
  const router = useRouter()
  const searchData = getComboboxData()

  const handleSearchSelect = (value: string) => {
    const selectedItem = searchData.find((item) => item.value === value)
    if (selectedItem?.url) {
      router.push(selectedItem.url)
    }
  }

  return (
    <div className={poppins.className}>
      {/* Hero Section */}
      <section className="min-h-auto pt-32 pb-20">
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
              <span className="text-foreground font-medium">Hjelp</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                HJELPESENTER
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-foreground mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Hvordan kan vi hjelpe deg?
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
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
              <Combobox
                data={searchData}
                type="artikkel"
                onValueChange={handleSearchSelect}
              >
                <ComboboxTrigger className="w-full h-14 justify-start text-left font-normal text-muted-foreground bg-card border-border hover:bg-muted hover:text-muted-foreground transition-colors">
                  Søk i FAQ, Support og Dokumentasjon...
                </ComboboxTrigger>
                <ComboboxContent popoverOptions={{ className: 'w-[var(--radix-popover-trigger-width)]' }}>
                  <ComboboxInput placeholder="Skriv for å søke..." />
                  <ComboboxList className="max-h-[400px] rounded-2xl">
                    <ComboboxEmpty>
                      <div className="text-center py-6 text-sm rounded-2xl text-muted-foreground">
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
                          <div className="flex flex-col gap-1 py-1 rounded-2xl">
                            <span className="font-medium text-sm  leading-tight">{item.label}</span>
                            {item.description && (
                              <span className="text-xs text-muted-foreground line-clamp-1">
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
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-20 bg-background">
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
                    <div className="group h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors duration-200">
                      {/* Icon */}
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>

                      {/* Content */}
                      <h3 className="text-2xl font-semibold text-foreground mb-3">
                        {category.title}
                      </h3>
                      <p className="text-muted-foreground text-base leading-relaxed mb-6">
                        {category.description}
                      </p>

                      {/* Stats */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">{category.stats}</span>
                        <ArrowRight className="w-5 h-5 text-foreground/20 group-hover:text-primary transition-colors duration-200" />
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
      <section className="py-20 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="text-center space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">
              Trenger du umiddelbar hjelp?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vårt supportteam er klare til å hjelpe deg med alle dine spørsmål.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a
                href="/help/support"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-primary-foreground bg-primary hover:bg-primary/90 transition-colors duration-200 group"
              >
                <MessageCircle className="w-5 h-5" />
                Kontakt Support
              </a>
              <a
                href="mailto:support@nett-stillaset.no"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-foreground border border-border hover:border-primary/30 transition-colors duration-200 group"
              >
                <Mail className="w-5 h-5" />
                Send e-post
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
