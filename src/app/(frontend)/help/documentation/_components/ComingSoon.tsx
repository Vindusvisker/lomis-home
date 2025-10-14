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
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
    },
    {
      icon: FileText,
      title: 'CMS Dokumentasjon',
      description: 'Lær hvordan du bruker Payload CMS til å administrere innhold',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Visuelle guider som viser deg hvordan ting fungerer',
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Code,
      title: 'Teknisk Referanse',
      description: 'Detaljert teknisk dokumentasjon for utviklere',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
    },
    {
      icon: Rocket,
      title: 'Best Practices',
      description: 'Tips og triks for å optimalisere din nettside',
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-yellow-50',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-neutral-50" ref={sectionRef}>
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
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-500 mb-6"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <BookOpen className="w-10 h-10 text-white" />
          </motion.div>

          <h2 className="text-4xl font-semibold text-gray-900 mb-4">Kommer snart!</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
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
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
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
                <div className="p-6 rounded-2xl bg-white border-2 border-gray-200 hover:shadow-lg transition-all duration-300 h-full">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.bgColor} mb-4`}>
                    <Icon className="w-6 h-6 text-gray-700" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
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
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 p-1">
            <div className="relative bg-white rounded-3xl p-8 sm:p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 mb-6">
                <Bell className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">
                Bli varslet når dokumentasjonen er klar
              </h3>
              <p className="text-gray-600 mb-8 max-w-xl mx-auto">
                Vi sender deg en e-post når dokumentasjonen er publisert, slik at du er blant de
                første til å lære.
              </p>
              <a
                href="/help/support"
                className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-white bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40"
              >
                <Bell className="w-5 h-5" />
                Kontakt oss
              </a>
            </div>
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
          <p className="text-gray-600 mb-4">I mellomtiden, her er noen nyttige ressurser:</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/help/faq"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-xl text-gray-900 border-2 border-gray-200 hover:border-orange-500 hover:bg-orange-50 transition-all"
            >
              Se FAQ
            </a>
            <a
              href="/help/support"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-xl text-gray-900 border-2 border-gray-200 hover:border-orange-500 hover:bg-orange-50 transition-all"
            >
              Kontakt Support
            </a>
          </div>
        </TimelineContent>
      </div>
    </section>
  )
}
