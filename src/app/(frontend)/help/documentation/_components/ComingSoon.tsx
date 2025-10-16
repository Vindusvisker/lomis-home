'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { BookOpen, FileText, Video, Code, Rocket, Bell } from 'lucide-react'

export default function ComingSoon() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.15,
        duration: 0.4,
      },
    }),
    hidden: {
      filter: 'blur(10px)',
      y: 20,
      opacity: 0,
    },
  }

  const upcomingFeatures = [
    {
      icon: BookOpen,
      title: 'Kom i gang guider',
      description: 'Steg-for-steg instruksjoner for å sette opp din nettside',
    },
    {
      icon: FileText,
      title: 'CMS Dokumentasjon',
      description: 'Lær hvordan du bruker Payload CMS til å administrere innhold',
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Visuelle guider som viser deg hvordan ting fungerer',
    },
    {
      icon: Code,
      title: 'Teknisk Referanse',
      description: 'Detaljert teknisk dokumentasjon for utviklere',
    },
    {
      icon: Rocket,
      title: 'Best Practices',
      description: 'Tips og triks for å optimalisere din nettside',
    },
  ]

  return (
    <section className="py-20 bg-background" ref={sectionRef}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
        {/* Coming Soon Message */}
        <TimelineContent
          as="div"
          animationNum={0}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <BookOpen className="w-10 h-10 text-primary" />
          </motion.div>

          <h2 className="text-4xl font-semibold text-foreground mb-4">Kommer snart!</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Vi jobber med å bygge ut vår dokumentasjon. I mellomtiden kan du kontakte oss direkte
            hvis du har spørsmål.
          </p>
        </TimelineContent>

        {/* What's Coming */}
        <TimelineContent
          as="div"
          animationNum={1}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="mb-12"
        >
          <h3 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Hva du kan se frem til
          </h3>
        </TimelineContent>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <TimelineContent
                key={feature.title}
                as="div"
                animationNum={index + 2}
                timelineRef={sectionRef}
                customVariants={revealVariants}
              >
                <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors duration-200 h-full">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </TimelineContent>
            )
          })}
        </div>

        {/* Notify Me Section */}
        <TimelineContent
          as="div"
          animationNum={8}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="mt-16"
        >
          <div className="relative overflow-hidden rounded-3xl bg-card border border-border p-8 sm:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Bell className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-foreground mb-4">
              Bli varslet når dokumentasjonen er klar
            </h3>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Vi sender deg en e-post når dokumentasjonen er publisert, slik at du er blant de
              første til å lære.
            </p>
            <a
              href="/help/support"
              className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-primary-foreground bg-primary hover:bg-primary/90 transition-colors duration-200"
            >
              <Bell className="w-5 h-5" />
              Kontakt oss
            </a>
          </div>
        </TimelineContent>

        {/* Temporary Resources */}
        <TimelineContent
          as="div"
          animationNum={9}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground mb-4">I mellomtiden, her er noen nyttige ressurser:</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/help/faq"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-xl text-foreground border border-border hover:border-primary/30 transition-colors duration-200"
            >
              Se FAQ
            </a>
            <a
              href="/help/support"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-xl text-foreground border border-border hover:border-primary/30 transition-colors duration-200"
            >
              Kontakt Support
            </a>
          </div>
        </TimelineContent>
      </div>
    </section>
  )
}
