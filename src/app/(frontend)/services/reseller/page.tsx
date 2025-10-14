'use client'
import React from 'react'
import { Poppins } from 'next/font/google'
import { motion } from 'framer-motion'
import {
  Users,
  TrendingUp,
  Award,
  Headphones,
  FileText,
  Zap,
  CheckCircle2,
  ArrowRight,
  DollarSign,
  Target,
  Briefcase,
  GraduationCap
} from 'lucide-react'
import Link from 'next/link'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

const benefits = [
  {
    icon: DollarSign,
    title: 'Høy Provisjon',
    description: 'Opptil 30% provisjon på alle salg. Jo mer du selger, desto mer tjener du.',
  },
  {
    icon: Headphones,
    title: 'Full Support',
    description: 'Vi tar oss av all teknisk support, så du kan fokusere på salg og kundeservice.',
  },
  {
    icon: FileText,
    title: 'Marketing-materiell',
    description: 'Få tilgang til profesjonelle presentasjoner, brosjyrer og salgsmateriell.',
  },
  {
    icon: Zap,
    title: 'Rask Utbetaling',
    description: 'Månedlig utbetaling av provisjon - enkelt og forutsigbart.',
  },
  {
    icon: Award,
    title: 'White Label',
    description: 'Selg tjenestene under ditt eget merkenavn med white label-løsning.',
  },
  {
    icon: GraduationCap,
    title: 'Opplæring',
    description: 'Komplett opplæring i produktene og hvordan du selger dem effektivt.',
  },
]

const whoIsItFor = [
  {
    icon: Briefcase,
    title: 'Konsulenter & Byråer',
    description: 'Utvid tjenestetilbudet ditt uten å ansette utviklere.',
  },
  {
    icon: Users,
    title: 'Markedsførere',
    description: 'Tilby nettsider som en del av din markedsføringspakke.',
  },
  {
    icon: Target,
    title: 'Selgere',
    description: 'Ny inntektskilde med høy provisjon og lav risiko.',
  },
]

const howItWorks = [
  {
    step: '1',
    title: 'Registrer deg',
    description: 'Fyll ut søknadsskjema og få tilgang til forhandlerportalen vår.',
  },
  {
    step: '2',
    title: 'Få opplæring',
    description: 'Gjennomfør vår opplæring og få tilgang til salgsmateriell.',
  },
  {
    step: '3',
    title: 'Selg tjenester',
    description: 'Start å selge våre tjenester til dine kunder.',
  },
  {
    step: '4',
    title: 'Motta provisjon',
    description: 'Få utbetalt provisjon månedlig - enkelt og oversiktlig.',
  },
]

const commissionTiers = [
  {
    tier: 'Bronze',
    sales: '0-5',
    commission: '20%',
    perks: ['Grunnleggende support', 'Standard materiell', 'Månedlig utbetaling'],
  },
  {
    tier: 'Sølv',
    sales: '6-15',
    commission: '25%',
    perks: ['Prioritert support', 'Premium materiell', 'Månedlig utbetaling', 'Co-marketing'],
    popular: true,
  },
  {
    tier: 'Gull',
    sales: '16+',
    commission: '30%',
    perks: [
      'Dedikert kontaktperson',
      'Eksklusivt materiell',
      'To-ukentlig utbetaling',
      'Co-marketing',
      'Early access',
    ],
  },
]

export default function ResellerPage() {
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
              <a href="/services" className="hover:text-orange-600 transition-colors">
                Tjenester
              </a>
              <span>/</span>
              <span className="text-gray-900 font-medium">Bli Forhandler</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold text-green-600 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                BLI FORHANDLER
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-gray-900 mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Tjen penger på{' '}
                <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                  nettsideløsninger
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
              Bli en del av vårt forhandlernettverk og selg profesjonelle nettsider til dine kunder.
              Ingen teknisk kunnskap kreves - vi tar oss av alt det tekniske.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-8 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">Opptil 30%</div>
                <div className="text-sm text-gray-600">Provisjon</div>
              </div>
              <div className="w-px h-12 bg-gray-300" />
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">100+</div>
                <div className="text-sm text-gray-600">Aktive forhandlere</div>
              </div>
              <div className="w-px h-12 bg-gray-300" />
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Hvorfor bli forhandler?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Alt du trenger for å lykkes som forhandler
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  className="p-6 rounded-xl bg-white border border-gray-200 hover:border-green-500 hover:shadow-lg transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-green-50 mb-4">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section className="py-20 bg-neutral-50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Hvem passer dette for?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Forhandlerprogrammet passer perfekt for
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {whoIsItFor.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  className="p-8 rounded-2xl bg-white border-2 border-gray-200 hover:border-green-500 transition-all duration-300 text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.15 }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 mb-4">
                    <Icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Slik fungerer det
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kom i gang på bare noen få enkle steg
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.5 + index * 0.15 }}
              >
                <div className="p-6 rounded-xl bg-neutral-50 border border-gray-200 h-full">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white flex items-center justify-center text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-3 w-6 h-0.5 bg-gradient-to-r from-green-500 to-emerald-600" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission Tiers */}
      <section className="py-20 bg-neutral-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Provisjonsnivåer
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Jo mer du selger, desto mer tjener du
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {commissionTiers.map((tier, index) => (
              <motion.div
                key={tier.tier}
                className={`relative p-8 rounded-2xl bg-white border-2 ${
                  tier.popular ? 'border-green-500 shadow-xl' : 'border-gray-200'
                } transition-all duration-300`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.8 + index * 0.15 }}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold">
                      Mest populært
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">{tier.tier}</h3>
                  <div className="text-sm text-gray-600 mb-4">{tier.sales} salg/måned</div>
                  <div className="text-5xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                    {tier.commission}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">Provisjon</div>
                </div>

                <ul className="space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.1 }}
            className="text-center space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900">
              Klar til å bli forhandler?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Søk i dag og begynn å tjene penger på nettsider allerede neste måned.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 group"
              >
                Søk nå
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-gray-900 border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all"
              >
                Se alle tjenester
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
