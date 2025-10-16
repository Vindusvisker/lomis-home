'use client'
import { useRef } from 'react'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { Mail, Phone, MessageCircle, Clock, MapPin, Users } from 'lucide-react'

export default function ContactMethods() {
  const methodsRef = useRef<HTMLDivElement>(null)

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

  const contactMethods = [
    {
      icon: Mail,
      title: 'E-post',
      description: 'Send oss en e-post når som helst',
      value: 'support@nett-stillaset.no',
      href: 'mailto:support@nett-stillaset.no',
    },
    {
      icon: Phone,
      title: 'Telefon',
      description: 'Ring oss på hverdager',
      value: '+47 958 37 274',
      href: 'tel:+4795837274',
    },
  ]

  const businessHours = [
    { day: 'Mandag - Fredag', hours: '09:00 - 17:00' },
    { day: 'Lørdag', hours: '10:00 - 14:00' },
    { day: 'Søndag', hours: 'Stengt' },
  ]

  return (
    <div ref={methodsRef} className="space-y-8">
      {/* Contact Methods */}
      <TimelineContent
        as="div"
        animationNum={0}
        timelineRef={methodsRef}
        customVariants={revealVariants}
      >
        <h2 className="text-2xl font-semibold text-foreground mb-6">Andre måter å kontakte oss</h2>
        <div className="space-y-4">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <TimelineContent
                key={method.title}
                as="a"
                href={method.href}
                animationNum={index + 1}
                timelineRef={methodsRef}
                customVariants={revealVariants}
                className="block group"
              >
                <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors duration-200">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{method.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                      <p className="text-sm font-medium text-primary">
                        {method.value}
                      </p>
                    </div>
                  </div>
                </div>
              </TimelineContent>
            )
          })}
        </div>
      </TimelineContent>

      {/* Additional Info */}
      <TimelineContent
        as="div"
        animationNum={4}
        timelineRef={methodsRef}
        customVariants={revealVariants}
        className="p-6 rounded-2xl bg-card border border-border"
      >
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Hva du kan forvente
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">✓</span>
            <span>Svar innen 2-4 timer i hverdager</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">✓</span>
            <span>Dedikert supportteam som kjenner din nettside</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">✓</span>
            <span>Oppfølging helt til problemet er løst</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">✓</span>
            <span>Support på norsk eller engelsk</span>
          </li>
        </ul>
      </TimelineContent>
    </div>
  )
}
