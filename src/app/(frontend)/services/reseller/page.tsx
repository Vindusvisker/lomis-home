'use client'
import React, { useRef } from 'react'
import { Poppins } from 'next/font/google'
import {
  Users,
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
import { TimelineContent } from '@/components/ui/timeline-animation'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

const benefits = [
  {
    icon: DollarSign,
    title: 'Høy provisjon',
    description: 'Opptil 30% provisjon på alle salg det første året kunden forblir aktiv.',
  },
  {
    icon: Headphones,
    title: 'Full support',
    description: 'Vi håndterer all drift og teknisk support. Du fokuserer på salget.',
  },
  {
    icon: FileText,
    title: 'Markedsføringsmateriell',
    description: 'Tilgang til presentasjoner, brosjyrer og ferdige salgsargumenter.',
  },
  {
    icon: Zap,
    title: 'Rask utbetaling',
    description: 'Provisjon utbetales månedlig – enkelt og forutsigbart.',
  },
  {
    icon: Award,
    title: 'White label',
    description: 'Selg under eget brand med vår white-label-løsning.',
  },
  {
    icon: GraduationCap,
    title: 'Opplæring',
    description: 'Kort opplæring i produktet og hvordan du lykkes i salg.',
  },
]

const whoIsItFor = [
  {
    icon: Briefcase,
    title: 'Konsulenter og byråer',
    description: 'Utvid tjenestene uten å ansette utviklere.',
  },
  {
    icon: Users,
    title: 'Markedsførere',
    description: 'Tilby nettsider som del av dine kampanjer og retainer-avtaler.',
  },
  {
    icon: Target,
    title: 'Selgere',
    description: 'Ny inntektsstrøm med høy provisjon og lav risiko.',
  },
]

const howItWorks = [
  {
    step: '1',
    title: 'Registrer deg',
    description: 'Send inn søknad og få tilgang til partnerportalen.',
  },
  {
    step: '2',
    title: 'Få opplæring',
    description: 'Kort onboarding + tilgang til salgs- og demomateriell.',
  },
  {
    step: '3',
    title: 'Selg tjenestene',
    description: 'Book møter, vi demonstrerer og leverer – du eier relasjonen.',
  },
  {
    step: '4',
    title: 'Motta provisjon',
    description: 'Månedlige utbetalinger med full oversikt pr. kunde.',
  },
]

const commissionTiers = [
  {
    tier: 'Nivå 1',
    sales: '0-5',
    commission: '20%',
    perks: ['Grunnleggende support', 'Standard materiell', 'Månedlig utbetaling'],
  },
  {
    tier: 'Nivå 2',
    sales: '6-15',
    commission: '25%',
    perks: ['Prioritert support', 'Premium materiell', 'Månedlig utbetaling', 'Co-marketing'],
    },
  {
    tier: 'Nivå 3',
    sales: '16+',
    commission: '30%',
    popular: true,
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
  const heroRef = useRef<HTMLElement>(null)
  const benefitsRef = useRef<HTMLElement>(null)
  const whoIsItForRef = useRef<HTMLElement>(null)
  const howItWorksRef = useRef<HTMLElement>(null)
  const commissionTiersRef = useRef<HTMLElement>(null)
  const ctaRef = useRef<HTMLElement>(null)

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
      },
    }),
    hidden: {
      y: 20,
      opacity: 0,
    },
  }

  return (
    <div className={poppins.className}>
      {/* Hero Section */}
      <section ref={heroRef} className="min-h-auto pt-32 pb-5 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <div className="text-center space-y-8">
            {/* Breadcrumb */}
            <TimelineContent
              timelineRef={heroRef}
              animationNum={0}
              customVariants={revealVariants}
              once={true}
              className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
            >
              <a href="/" className="hover:text-primary transition-colors">
                Hjem
              </a>
              <span>/</span>
              <a href="/services" className="hover:text-primary transition-colors">
                Tjenester
              </a>
              <span>/</span>
              <span className="text-foreground font-medium">Bli Reseller</span>
            </TimelineContent>

            {/* Main Heading */}
            <div>
              <TimelineContent
                timelineRef={heroRef}
                animationNum={1}
                customVariants={revealVariants}
                once={true}
                as="span"
                className="inline-block text-sm font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4"
              >
                BLI RESELLER
              </TimelineContent>
              <TimelineContent
                timelineRef={heroRef}
                animationNum={2}
                customVariants={revealVariants}
                once={true}
                as="h1"
                className="lg:text-7xl md:text-6xl text-5xl font-semibold text-foreground mb-6"
              >
                Tjen penger på nettsideløsninger
              </TimelineContent>
            </div>

            {/* Subtitle */}
            <TimelineContent
              timelineRef={heroRef}

              customVariants={revealVariants}
              animationNum={3}
              once={true}
              as="p"
              className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
            >
              Bli en del av partnernettverket vårt og selg profesjonelle nettsider til dine kunder.
              Ingen teknisk kompetanse nødvendig, vi leverer, drifter og støtter.
            </TimelineContent>

            {/* Stats */}
            <TimelineContent
              timelineRef={heroRef}

              customVariants={revealVariants}
              animationNum={4}
              once={true}
              className="flex flex-wrap items-center justify-center gap-8 pt-4"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-1">Opptil 30%</div>
                <div className="text-sm text-muted-foreground">Provisjon første året</div>
              </div>
              <div className="w-px h-12 bg-primary/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-1">2+</div>
                <div className="text-sm text-muted-foreground">Aktive resellere</div>
              </div>
              <div className="w-px h-12 bg-primary/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-1">Ukentlig</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </TimelineContent>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section ref={benefitsRef} className="py-20 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <TimelineContent
            timelineRef={benefitsRef}

            customVariants={revealVariants}
            animationNum={0}
            once={true}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
              Hvorfor bli reseller?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Alt du trenger for å lykkes som reseller
            </p>
          </TimelineContent>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <TimelineContent
                  key={benefit.title}
                  timelineRef={benefitsRef}

                  customVariants={revealVariants}
                  animationNum={index + 1}
                  once={true}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors duration-200"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                </TimelineContent>
              )
            })}
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section ref={whoIsItForRef} className="py-20 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <TimelineContent
            timelineRef={whoIsItForRef}

            customVariants={revealVariants}
            animationNum={0}
            once={true}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
              Hvem passer dette for?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Resellerprogrammet passer perfekt for
            </p>
          </TimelineContent>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {whoIsItFor.map((item, index) => {
              const Icon = item.icon
              return (
                <TimelineContent
                  key={item.title}
                  timelineRef={whoIsItForRef}

                  customVariants={revealVariants}
                  animationNum={index + 1}
                  once={true}
                  className="p-8 rounded-2xl bg-card border-2 border-border hover:border-primary/30 transition-colors duration-200 text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </TimelineContent>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section ref={howItWorksRef} className="py-20 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <TimelineContent
            timelineRef={howItWorksRef}

            customVariants={revealVariants}
            animationNum={0}
            once={true}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
              Slik fungerer det
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kom i gang på bare noen få enkle steg
            </p>
          </TimelineContent>

          <div className="grid md:grid-cols-4 gap-6">
            {howItWorks.map((item, index) => (
              <TimelineContent
                key={item.step}
                timelineRef={howItWorksRef}

                customVariants={revealVariants}
                animationNum={index + 1}
                once={true}
                className="relative"
              >
                <div className="p-6 rounded-xl bg-card border border-border h-full">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-3 w-6 h-0.5 bg-primary" />
                )}
              </TimelineContent>
            ))}
          </div>
        </div>
      </section>

      {/* Commission Tiers */}
      <section ref={commissionTiersRef} className="py-20 bg-background">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10">
          <TimelineContent
            timelineRef={commissionTiersRef}

            customVariants={revealVariants}
            animationNum={0}
            once={true}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
              Provisjonsnivåer
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Jo mer du selger, desto mer tjener du. Provisjon gjelder det første året kunden er aktiv.
            </p>
          </TimelineContent>

          <div className="grid md:grid-cols-3 gap-8">
            {commissionTiers.map((tier, index) => (
              <TimelineContent
                key={tier.tier}
                timelineRef={commissionTiersRef}

                customVariants={revealVariants}
                animationNum={index + 1}
                once={true}
                className={`relative p-8 rounded-2xl bg-card border-2 ${
                  tier.popular ? 'border-primary' : 'border-border hover:border-primary/30'
                } transition-colors duration-200`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-block px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                      Partneravtale
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-2">{tier.tier}</h3>
                  <div className="text-sm text-muted-foreground mb-4">{tier.sales} salg/kvartalet</div>
                  <div className="text-5xl font-bold text-primary">
                    {tier.commission}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">Provisjon</div>
                </div>

                <ul className="space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </TimelineContent>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-20 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
          <TimelineContent
            timelineRef={ctaRef}

            customVariants={revealVariants}
            animationNum={0}
            once={true}
            className="text-center space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">
              Klar til å bli reseller?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Søk i dag og begynn å tjene penger på nettsider allerede neste måned.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl group"
              >
                Søk nå
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-foreground border-2 border-border hover:border-primary hover:bg-primary/10 transition-all"
              >
                Se alle tjenester
              </Link>
            </div>
          </TimelineContent>
        </div>
      </section>
    </div>
  )
}
