'use client'
import React from 'react'
import { Poppins } from 'next/font/google'
import { motion } from 'framer-motion'
import {
  Wrench,
  Shield,
  RefreshCw,
  Zap,
  HeadphonesIcon,
  BarChart,
  ArrowRight,
  Clock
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
    icon: RefreshCw,
    title: 'Regelmessige Oppdateringer',
    description: 'Vi holder din nettside oppdatert med de nyeste versjonene av programvare og plugins.',
  },
  {
    icon: Shield,
    title: 'Sikkerhet & Backup',
    description: 'Daglige sikkerhetskopier og proaktiv sikkerhetsmonitering for å beskytte ditt innhold.',
  },
  {
    icon: Zap,
    title: 'Ytelsesoptimalisering',
    description: 'Kontinuerlig overvåking og optimalisering for å sikre rask lastetid.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Prioritert Support',
    description: 'Rask respons på henvendelser og teknisk support når du trenger det.',
  },
  {
    icon: BarChart,
    title: 'Månedlige Rapporter',
    description: 'Få innsikt i hvordan nettsiden presterer med detaljerte månedlige rapporter.',
  },
  {
    icon: Clock,
    title: 'Oppetidsgaranti',
    description: '99.9% oppetidsgaranti med proaktiv overvåking 24/7.',
  },
]


const whyMaintenance = [
  {
    title: 'Sikkerhet',
    description: 'Hackere angriper nettsider 24/7. Regelmessig vedlikehold beskytter deg mot trusler og sikrer at dine data er trygge.',
    stat: '30,000+',
    statLabel: 'nettsider hackes daglig',
  },
  {
    title: 'Ytelse',
    description: 'En treg nettside koster deg kunder. Vi sørger for at siden din alltid laster raskt og gir god brukeropplevelse.',
    stat: '53%',
    statLabel: 'forlater siden hvis den tar >3 sek å laste',
  },
  {
    title: 'Søkemotorer',
    description: 'Google straffer utdaterte og trege nettsider. Hold nettsiden oppdatert for å rangere høyere i søkeresultatene.',
    stat: '#1',
    statLabel: 'på Google får 28% av klikk',
  },
]

export default function MaintenancePage() {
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
              <span className="text-gray-900 font-medium">Drift og Vedlikehold</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold text-blue-600 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                DRIFT OG VEDLIKEHOLD
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-gray-900 mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Hold nettsiden din{' '}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-600 bg-clip-text text-transparent">
                  sikker og oppdatert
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
              Vi tar oss av alt det tekniske, så du kan fokusere på det du er best på - å drive din bedrift.
              Fast månedspris uten overraskelser.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Why Maintenance Section */}
      <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Hvorfor trenger du vedlikehold?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              En nettside er ikke noe du setter opp og glemmer
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyMaintenance.map((item, index) => (
              <motion.div
                key={item.title}
                className="p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-600 bg-clip-text text-transparent mb-2">
                    {item.stat}
                  </div>
                  <div className="text-sm text-gray-500">{item.statLabel}</div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure & Plans Section */}
      <section className="py-20">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
              Hva er inkludert i driften?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Vi bruker moderne skyteknologi fra Vercel og Neon DB for å gi deg rask, sikker og pålitelig hosting
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Standard Plan Infrastructure */}
            <motion.div
              className="p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">Standard Plan</h3>
                <p className="text-blue-700 font-medium">Vercel Hobby + Neon Free</p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-600" />
                    Hosting (Vercel Hobby)
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700 ml-7">
                    <li>• 100 GB båndbredde/måned</li>
                    <li>• Lynraske nettsider med Edge-nettverk</li>
                    <li>• Automatisk skalering</li>
                    <li>• Gratis SSL-sertifikat</li>
                    <li>• Deploy på sekunder</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-blue-200">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    Database (Neon Free)
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700 ml-7">
                    <li>• 0.5 GB lagring</li>
                    <li>• Ubegrenset antall spørringer</li>
                    <li>• Automatisk backup</li>
                    <li>• Point-in-time restore</li>
                    <li>• Branching for testing</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-blue-200">
                  <p className="text-sm text-gray-600 italic">
                    Perfekt for de fleste små og mellomstore nettsider med normal trafikk
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Enterprise Plan Infrastructure */}
            <motion.div
              className="p-8 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white border-2 border-gray-700"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-semibold mb-2">Enterprise Plan</h3>
                <p className="text-blue-400 font-medium">Vercel Pro + Neon Scale</p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-400" />
                    Hosting (Vercel Pro)
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-300 ml-7">
                    <li>• 1 TB båndbredde/måned</li>
                    <li>• Prioritert Edge-nettverk</li>
                    <li>• Avansert analytics</li>
                    <li>• Team-samarbeid</li>
                    <li>• Passordbeskytte sider</li>
                    <li>• Prioritert support</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-700">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-400" />
                    Database (Neon Scale)
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-300 ml-7">
                    <li>• 10 GB lagring (skalerbart)</li>
                    <li>• Høyere ytelse</li>
                    <li>• Lengre backup-periode</li>
                    <li>• Dedikerte ressurser</li>
                    <li>• Prioritert support</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-700">
                  <p className="text-sm text-gray-400 italic">
                    For store nettsider med høy trafikk og avanserte krav
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mt-12 p-6 rounded-xl bg-blue-50 border border-blue-200 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <HeadphonesIcon className="w-5 h-5 text-blue-600" />
              Trenger du mer?
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed">
              Hvis nettsiden din vokser utover grensene i Standard-planen, oppgraderer vi deg til Enterprise ved avtale.
              Du betaler kun for det du faktisk bruker, ingen overraskelser. Vi monitorerer trafikk og ressursbruk
              og varsler deg i god tid før eventuelle begrensninger nås.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />
    </div>
  )
}
