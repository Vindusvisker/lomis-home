'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { MessageCircle, Mail, Phone } from 'lucide-react'

export default function FaqCta() {
  const ctaRef = useRef<HTMLDivElement>(null)

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.2,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: 'blur(10px)',
      y: 20,
      opacity: 0,
    },
  }

  return (
    <section className="py-20 bg-neutral-50" ref={ctaRef}>
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-10">
        <TimelineContent
          as="div"
          animationNum={0}
          timelineRef={ctaRef}
          customVariants={revealVariants}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 p-1"
        >
          <div className="relative bg-white rounded-3xl p-8 sm:p-12">
            <div className="text-center space-y-6">
              {/* Icon */}
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <MessageCircle className="w-8 h-8 text-orange-600" />
              </motion.div>

              {/* Heading */}
              <TimelineContent
                as="div"
                animationNum={1}
                timelineRef={ctaRef}
                customVariants={revealVariants}
              >
                <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900">
                  Fant du ikke det du lette etter?
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
                  Vi er her for å hjelpe! Ta kontakt med oss direkte, så svarer vi på alle dine
                  spørsmål.
                </p>
              </TimelineContent>

              {/* CTA Buttons */}
              <TimelineContent
                as="div"
                animationNum={2}
                timelineRef={ctaRef}
                customVariants={revealVariants}
                className="flex flex-wrap items-center justify-center gap-4 pt-4"
              >
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-white bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 group"
                >
                  <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Send oss en melding
                </a>
                <a
                  href="tel:+4795837274"
                  className="inline-flex items-center gap-2 text-base font-medium h-14 px-8 rounded-xl text-gray-900 border-2 border-gray-200 hover:border-orange-500 hover:bg-orange-50 transition-all group"
                >
                  <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Ring oss
                </a>
              </TimelineContent>

              {/* Contact Info */}
              <TimelineContent
                as="div"
                animationNum={3}
                timelineRef={ctaRef}
                customVariants={revealVariants}
                className="pt-8 border-t border-gray-200"
              >
                <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-orange-600" />
                    <a
                      href="mailto:support@nett-stillaset.no"
                      className="hover:text-orange-600 transition-colors"
                    >
                      support@nett-stillaset.no
                    </a>
                  </div>
                  <div className="w-px h-4 bg-gray-300" />
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-orange-600" />
                    <a href="tel:+4795837274" className="hover:text-orange-600 transition-colors">
                      +47 958 37 274
                    </a>
                  </div>
                  <div className="w-px h-4 bg-gray-300" />
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-orange-600" />
                    <span>Responstid: Innen 24 timer</span>
                  </div>
                </div>
              </TimelineContent>
            </div>
          </div>
        </TimelineContent>

        {/* Additional Help Resources */}
        <TimelineContent
          as="div"
          animationNum={4}
          timelineRef={ctaRef}
          customVariants={revealVariants}
          className="grid sm:grid-cols-2 gap-6 mt-12 max-w-2xl mx-auto"
        >
          <div className="text-center p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
              <Mail className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">E-post Support</h3>
            <p className="text-sm text-gray-600">Send oss en e-post, vi svarer innen 24 timer</p>
          </div>

          <div className="text-center p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 mb-4">
              <Phone className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Telefon</h3>
            <p className="text-sm text-gray-600">Ring oss på hverdager mellom 09:00 - 17:00</p>
          </div>
        </TimelineContent>
      </div>
    </section>
  )
}
