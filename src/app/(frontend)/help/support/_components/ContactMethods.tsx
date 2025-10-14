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
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Phone,
      title: 'Telefon',
      description: 'Ring oss på hverdager',
      value: '+47 958 37 274',
      href: 'tel:+4795837274',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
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
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Andre måter å kontakte oss</h2>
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
                <div className="p-6 rounded-2xl bg-white border-2 border-gray-200 hover:border-transparent hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                  {/* Gradient border on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
                  <div className="absolute inset-[2px] bg-white rounded-2xl -z-10" />

                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${method.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-gray-700" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{method.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{method.description}</p>
                      <p className="text-sm font-medium text-orange-600 group-hover:text-orange-700">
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

      {/* Business Hours */}
      <TimelineContent
        as="div"
        animationNum={4}
        timelineRef={methodsRef}
        customVariants={revealVariants}
        className="p-6 rounded-2xl bg-neutral-50 border border-gray-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
            <Clock className="w-5 h-5 text-orange-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Åpningstider</h3>
        </div>
        <div className="space-y-2">
          {businessHours.map((schedule) => (
            <div key={schedule.day} className="flex justify-between text-sm">
              <span className="text-gray-600">{schedule.day}</span>
              <span className="font-medium text-gray-900">{schedule.hours}</span>
            </div>
          ))}
        </div>
      </TimelineContent>

      {/* Additional Info */}
      <TimelineContent
        as="div"
        animationNum={5}
        timelineRef={methodsRef}
        customVariants={revealVariants}
        className="p-6 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200"
      >
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-orange-600" />
          Hva du kan forvente
        </h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5">✓</span>
            <span>Svar innen 2-4 timer i hverdager</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5">✓</span>
            <span>Dedikert supportteam som kjenner din nettside</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5">✓</span>
            <span>Oppfølging helt til problemet er løst</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5">✓</span>
            <span>Support på norsk eller engelsk</span>
          </li>
        </ul>
      </TimelineContent>
    </div>
  )
}
