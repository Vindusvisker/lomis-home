'use client'
import React from 'react'
import { Poppins } from 'next/font/google'
import { motion } from 'framer-motion'
import {
  Calendar,
  ShoppingCart,
  Mail,
  MessageSquare,
  CreditCard,
  Globe,
  CheckCircle2,
  ArrowRight,
  Users,
  FileText,
  Video,
  FileInput,
  Link2,
  Bot,
  BarChart3,
  Shield,
  TrendingUp
} from 'lucide-react'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

const addOns = [
  {
    icon: Video,
    title: 'Videointegrasjon',
    price: 'fra 1.495',
    period: ' kr',
    description: 'Integrer videoer fra YouTube, Vimeo eller ditt eget videobibliotek.',
    features: [
      'YouTube/Vimeo',
      'Videogalleri',
      'Automatisk optimalisering',
      'Responsive videoer',
      'Analytics',
    ],
    popular: false,
  },
  {
    icon: MessageSquare,
    title: 'Kontaktwidget',
    price: 'fra 1.995',
    period: ' kr',
    description: 'La besøkende sende meldinger direkte fra nettsiden. Alle henvendelser sendes til din e-post.',
    features: [
      'Meldings-widget på nettsiden',
      'E-postvarsler ved nye henvendelser',
      'Tilpassbar design',
      'Spam-beskyttelse',
      'Enkel integrasjon',
    ],
    popular: false,
  },
  {
    icon: Mail,
    title: 'Nyhetsbrev',
    price: 'fra 2.995',
    period: ' kr',
    description: 'Hold kontakten med kundene dine gjennom profesjonelle nyhetsbrev og e-postmarkedsføring.',
    features: [
      'E-postlister',
      'Automatiske kampanjer',
      'Maler og design',
      'Statistikk og rapporter',
      'Mailchimp/SendGrid',
    ],
    popular: true,
  },
  {
    icon: FileInput,
    title: 'Skjemaer & Automatisering',
    price: 'fra 4.995',
    period: ' kr',
    description: 'Få skreddersydde skjemaer som kan samle inn leads, påmeldinger eller søknader – med mulighet for integrasjoner mot CRM eller Zapier.',
    features: [
      'Tilpassede skjemaer',
      'Integrasjon mot e-post eller CRM',
      'Automatiske varsler',
      'Eksport av data',
      'Enkel statistikk',
    ],
    popular: false,
  },
  {
    icon: Globe,
    title: 'Flerspråklig',
    price: 'fra 5.995',
    period: ' kr/språk',
    description: 'Nå ut til et internasjonalt marked med din nettside på flere språk.',
    features: [
      'Ubegrenset antall språk',
      'Språkvelger',
      'SEO for hvert språk',
      'Automatisk språkdeteksjon',
      'Oversettelsesverktøy',
    ],
    popular: false,
  },
  {
    icon: Bot,
    title: 'AI-assistent / Chatbot',
    price: 'fra 7.995',
    period: ' kr',
    description: 'La en AI-assistent svare på vanlige spørsmål direkte på nettsiden din, døgnet rundt.',
    features: [
      'Trening på egne FAQer og innhold',
      'Integrasjon med chat og e-post',
      'Automatisk leads-innsamling',
      'Skalerbart oppsett',
      'Månedsrapporter',
    ],
    popular: false,
  },
  {
    icon: Calendar,
    title: 'Booking-system',
    price: 'fra 10.995',
    period: ' kr',
    description: 'La kundene dine bestille time eller avtale direkte på nettsiden. Perfekt for frisører, tannleger, konsulenter og mer.',
    features: [
      'Online tidsbestilling 24/7',
      'Automatiske påminnelser',
      'Kalenderintegrasjon',
      'SMS-varsler',
      'Tilpassbar logikk',
    ],
    popular: true,
  },
  {
    icon: CreditCard,
    title: 'Betalingsintegrasjon',
    price: 'På forespørsel',
    period: '',
    description: 'Ta imot betalinger med Stripe, Vipps eller andre betalingsløsninger. Pris avhenger av kompleksitet og integrasjoner.',
    features: [
      'Stripe/Vipps',
      'Abonnementer',
      'Fakturaer',
      'Sikker betaling',
      'Automatiske kvitteringer',
    ],
    popular: false,
  },
  {
    icon: Users,
    title: 'Medlemsområde',
    price: 'På forespørsel',
    period: '',
    description: 'Opprett et lukket område for medlemmer med eksklusivt innhold og funksjonalitet. Kompleks løsning som krever grundig planlegging.',
    features: [
      'Brukerpålogging',
      'Medlemsprofiler',
      'Lukket innhold',
      'Abonnementer',
      'Brukeradministrasjon',
    ],
    popular: false,
  },
  {
    icon: FileText,
    title: 'Kundeportal',
    price: 'På forespørsel',
    period: '',
    description: 'Gi kundene dine tilgang til fakturaer, dokumenter og prosjektstatus. En avansert løsning tilpasset dine behov.',
    features: [
      'Dokumentdeling',
      'Fakturaer',
      'Prosjektoversikt',
      'Meldingssystem',
      'Filnedlasting',
    ],
    popular: false,
  },
  {
    icon: Link2,
    title: 'CRM-integrasjon',
    price: 'På forespørsel',
    period: '',
    description: 'Koble nettsiden direkte til systemene du allerede bruker, som HubSpot, SuperOffice eller Pipedrive.',
    features: [
      'Lead-synk',
      'Kontakthåndtering',
      'Automatisert loggføring',
      'Rapportering',
      'Skreddersydd oppsett',
    ],
    popular: false,
  },
  {
    icon: BarChart3,
    title: 'Rapporteringsdashboard',
    price: 'På forespørsel',
    period: '',
    description: 'Få et eget dashboard koblet til PostHog eller Google Analytics, skreddersydd til dine KPIer.',
    features: [
      'Trafikk og leads i sanntid',
      'Kampanjeoversikt',
      'Rapportering pr. måned/kvartal',
      'Tilpassede grafer og widgets',
      'Eksport til Excel/PDF',
    ],
    popular: false,
  },
]

const customAddOns = [
  'API-integrasjoner (CRM, ERP, etc.)',
  'Tilpasset funksjonalitet',
  'Tredjepartstjenester',
  'Avanserte skjemaer',
  'Dashboard og rapporter',
  'Og mye mer...',
]

export default function AddOnsPage() {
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
              <a href="/services" className="hover:text-primary transition-colors">
                Tjenester
              </a>
              <span>/</span>
              <span className="text-foreground font-medium">Tilleggstjenester</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                TILLEGGSTJENESTER
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-foreground mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Utvid mulighetene med kraftige tillegg
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Velg kun de funksjonene du trenger. Våre tillegg er fleksible, modulbaserte og skreddersys bedriften din. Alle priser er fra-priser og avhenger av behov og kompleksitet.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Add-ons Grid */}
      <section className="py-20 bg-background">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOns.map((addOn, index) => {
              const Icon = addOn.icon
              return (
                <motion.div
                  key={addOn.title}
                  className={`relative p-6 rounded-xl bg-card border transition-colors duration-200 ${
                    addOn.popular
                      ? 'border-primary/50 hover:border-primary'
                      : 'border-border hover:border-primary/30'
                  }`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                >
                  {addOn.popular && (
                    <div className="absolute -top-2 -right-2 px-2 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      Populært
                    </div>
                  )}

                  <div className="p-2 rounded-lg bg-primary/10 inline-flex mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>

                  <h3 className="text-base font-semibold text-foreground mb-1">{addOn.title}</h3>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-lg font-bold text-primary">{addOn.price}</span>
                    <span className="text-xs text-muted-foreground">{addOn.period}</span>
                  </div>

                  <p className="text-muted-foreground text-xs leading-relaxed mb-4">{addOn.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {addOn.features.map((feature) => (
                      <span key={feature} className="px-2 py-0.5 rounded-md bg-secondary/50 text-xs text-foreground/60">
                        {feature}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Disclaimer */}
          <motion.div
            className="mt-16 pt-6 border-t border-border max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              Alle priser er eks. mva. og avhenger av dine spesifikke behov og kompleksitet.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Custom Add-ons Section */}
      <section className="py-20 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Tilpassede løsninger
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Vi kan utvikle løsninger basert på dine spesifikke behov
            </p>
          </motion.div>

          <motion.div
            className="relative max-w-4xl mx-auto p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors duration-200"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 mb-8">
              {customAddOns.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-sm font-medium text-primary transition-colors duration-200"
            >
              Kontakt oss
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
