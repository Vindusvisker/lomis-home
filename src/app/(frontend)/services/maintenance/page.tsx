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
              <span className="text-foreground font-medium">Drift og Vedlikehold</span>
            </motion.div>

            {/* Main Heading */}
            <div>
              <motion.span
                className="inline-block text-sm font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                DRIFT OG VEDLIKEHOLD
              </motion.span>
              <motion.h1
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-foreground mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Hold nettsiden din sikker og oppdatert
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Vi tar oss av alt det tekniske, så du kan fokusere på det du er best på - å drive din bedrift.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Why Maintenance Section */}
      <section className="py-20 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
              Hvorfor trenger du vedlikehold?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              En nettside er ikke noe du setter opp og glemmer
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {whyMaintenance.map((item, index) => (
              <motion.div
                key={item.title}
                className="p-6 border-l-2 border-primary/20 hover:border-primary/40 transition-colors duration-200"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <div className="mb-4">
                  <div className="text-4xl font-bold text-primary mb-1">
                    {item.stat}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">{item.statLabel}</div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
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
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
              Hva er inkludert i driften?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vi bruker moderne skyteknologi fra Vercel og Neon DB for å gi deg rask, sikker og pålitelig hosting
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Standard Plan Infrastructure */}
            <motion.div
              className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors duration-200"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="mb-8">
                <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">Standard</div>
                <p className="text-sm text-muted-foreground">Skreddersydd for små bedrifter</p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-4 h-4 text-primary" />
                    <h4 className="text-sm font-semibold text-foreground">Hosting</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>100 GB båndbredde/måned</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Edge-nettverk</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Automatisk skalering</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>SSL-sertifikat</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-4 h-4 text-primary" />
                    <h4 className="text-sm font-semibold text-foreground">Database</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>0.5 GB lagring</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Ubegrenset spørringer</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Automatisk backup</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Branching for testing</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Avansert Plan Infrastructure */}
            <motion.div
              className="relative p-8 rounded-2xl border-2 border-primary/30 hover:border-primary/50 transition-colors duration-200"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <div className="absolute inset-0 bg-primary/5 rounded-2xl" />
              <div className="relative">
                <div className="mb-8">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium mb-3">Avansert</div>
                  <p className="text-sm text-muted-foreground">Alt skreddersydd til ditt behov</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-4 h-4 text-primary" />
                      <h4 className="text-sm font-semibold text-foreground">Hosting</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>1 TB båndbredde/måned</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Prioritert Edge-nettverk</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Avansert analytics</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Team-samarbeid</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Passordbeskytte sider</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-4 h-4 text-primary" />
                      <h4 className="text-sm font-semibold text-foreground">Database</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>10 GB lagring (skalerbart)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Høyere ytelse</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Lengre backup-periode</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Dedikerte ressurser</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mt-16 pt-6 border-t border-border max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <p className="text-sm text-muted-foreground leading-relaxed">
              Hvis nettsiden din vokser utover grensene i Standard-planen, oppgraderer vi deg til Avansert ved avtale.
              Du betaler kun for det du faktisk bruker.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />
    </div>
  )
}
