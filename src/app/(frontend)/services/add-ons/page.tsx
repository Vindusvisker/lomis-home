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
    color: 'from-red-500 to-pink-500',
    bgColor: 'bg-red-50',
    iconColor: 'text-red-600',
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
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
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
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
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
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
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
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-600',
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
    color: 'from-fuchsia-500 to-purple-500',
    bgColor: 'bg-fuchsia-50',
    iconColor: 'text-fuchsia-600',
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
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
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
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50',
    iconColor: 'text-violet-600',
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
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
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
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600',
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
    color: 'from-sky-500 to-blue-500',
    bgColor: 'bg-sky-50',
    iconColor: 'text-sky-600',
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
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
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
              <span className="text-gray-900 font-medium">Tilleggstjenester</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold text-purple-600 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                TILLEGGSTJENESTER
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-gray-900 mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Utvid mulighetene med{' '}
                <span className="bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent">
                  kraftige tillegg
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
              Velg kun de funksjonene du trenger. Våre tillegg er fleksible, modulbaserte og skreddersys bedriften din. Alle priser er fra-priser og avhenger av behov og kompleksitet.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Add-ons Grid */}
      <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {addOns.map((addOn, index) => {
              const Icon = addOn.icon
              return (
                <motion.div
                  key={addOn.title}
                  className={`group p-6 rounded-2xl bg-white border-2 ${addOn.popular ? 'border-purple-500' : 'border-gray-200'} hover:border-transparent hover:shadow-xl transition-all duration-300 relative overflow-visible`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                >
                  {/* Popular badge */}
                  {addOn.popular && (
                    <div className="absolute -top-3 -right-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 text-white text-xs font-semibold shadow-lg">
                        Populært valg
                      </span>
                    </div>
                  )}

                  {/* Gradient border on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${addOn.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
                  <div className="absolute inset-[2px] bg-white rounded-2xl -z-10" />

                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${addOn.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${addOn.iconColor}`} />
                  </div>

                  {/* Title and Price */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{addOn.title}</h3>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-2xl font-bold text-gray-900">{addOn.price}</span>
                    <span className="text-sm text-gray-600">{addOn.period}</span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{addOn.description}</p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {addOn.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>

          {/* Disclaimer */}
          <motion.div
            className="mt-12 p-6 rounded-xl bg-white border border-gray-200 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <p className="text-sm text-gray-600 text-center leading-relaxed">
              <strong className="text-gray-900">Viktig informasjon:</strong> Alle priser er eks. mva. og avhenger av dine spesifikke behov og kompleksitet. Vi gir alltid en detaljert pris før oppstart, slik at det ikke blir noen overraskelser underveis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Custom Add-ons Section */}
      <section className="py-20 bg-neutral-50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 mb-4">
              TILPASSEDE LØSNINGER
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Trenger du noe spesielt?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Vi kan utvikle tilpassede løsninger basert på dine spesifikke behov
            </p>
          </motion.div>

          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="p-8 rounded-2xl bg-white border-2 border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Eksempler på tilpassede tillegg:
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {customAddOns.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-gray-600 mb-4">
                  Har du en ide eller et spesifikt behov? Kontakt oss for en uforpliktende samtale
                  om hva vi kan lage for deg.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-base font-medium h-12 px-6 rounded-xl text-white bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 transition-all shadow-lg shadow-purple-500/30"
                >
                  Kontakt oss
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
