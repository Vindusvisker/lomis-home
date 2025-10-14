'use client'
import { useRef } from 'react'
import { TimelineContent } from '@/components/ui/timeline-animation'
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from '@/components/ui/accordion'
import { Plus, DollarSign, Code, Rocket } from 'lucide-react'
import type { FAQItem } from '../page'

interface FaqSectionProps {
  faqs: FAQItem[]
}

const categoryConfig = {
  pricing: {
    title: 'Priser & Betaling',
    icon: DollarSign,
    description: 'Alt om kostnader, abonnement og betalingsmuligheter',
  },
  technical: {
    title: 'Teknisk & Plattform',
    icon: Code,
    description: 'Informasjon om teknologi, sikkerhet og CMS',
  },
  'getting-started': {
    title: 'Kom i gang',
    icon: Rocket,
    description: 'Veiledning for å starte med din nye nettside',
  },
}

export default function FaqSection({ faqs }: FaqSectionProps) {
  const faqRef = useRef<HTMLDivElement>(null)

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.05,
        duration: 0.2,
      },
    }),
    hidden: {
      filter: 'blur(10px)',
      y: 20,
      opacity: 0,
    },
  }

  // Group FAQs by category
  const categorizedFaqs = {
    pricing: faqs.filter((faq) => faq.category === 'pricing'),
    technical: faqs.filter((faq) => faq.category === 'technical'),
    'getting-started': faqs.filter((faq) => faq.category === 'getting-started'),
  }

  // Check if any results
  const hasResults = faqs.length > 0

  return (
    <section className="py-20 bg-gradient-to-b from-white to-neutral-50" ref={faqRef}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-10">
        {!hasResults ? (
          <TimelineContent
            as="div"
            animationNum={0}
            timelineRef={faqRef}
            customVariants={revealVariants}
            className="text-center py-20"
          >
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Ingen resultater funnet
              </h3>
              <p className="text-gray-600">
                Prøv å søke med andre søkeord, eller ta kontakt med oss direkte for å få svar på
                ditt spørsmål.
              </p>
            </div>
          </TimelineContent>
        ) : (
          <div className="space-y-16">
            {(Object.keys(categoryConfig) as Array<keyof typeof categoryConfig>).map(
              (categoryKey, categoryIndex) => {
                const categoryFaqs = categorizedFaqs[categoryKey]
                if (categoryFaqs.length === 0) return null

                const config = categoryConfig[categoryKey]
                const Icon = config.icon

                return (
                  <TimelineContent
                    key={categoryKey}
                    as="div"
                    animationNum={categoryIndex}
                    timelineRef={faqRef}
                    customVariants={revealVariants}
                    className="space-y-6"
                  >
                    {/* Category Header */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-semibold text-gray-900 mb-2">
                          {config.title}
                        </h2>
                        <p className="text-gray-600">{config.description}</p>
                      </div>
                    </div>

                    {/* FAQ Accordion */}
                    <Accordion defaultValue="item-0">
                      {categoryFaqs.map((faq, index) => (
                        <AccordionItem
                          key={index}
                          value={`item-${index}`}
                          className="mb-3 rounded-xl bg-white border border-neutral-200 shadow-sm hover:shadow-md transition-shadow w-full data-[active]:pb-3"
                        >
                          <TimelineContent
                            as="div"
                            animationNum={categoryIndex * 10 + index + 1}
                            timelineRef={faqRef}
                            customVariants={revealVariants}
                          >
                            <AccordionHeader
                              customIcon
                              className="hover:no-underline p-0 pl-6 py-4 relative data-[active]:bg-transparent hover:bg-neutral-50 text-neutral-950 hover:text-neutral-950 data-[active]:text-neutral-950 text-base sm:text-lg transition-colors"
                            >
                              <span className="font-medium pr-4">{faq.question}</span>
                              <span className="relative group-data-[active]:rotate-90 border border-neutral-200 bg-orange-50 text-orange-600 p-2 -translate-x-1 rounded-xl transition-all duration-300 group-hover:bg-orange-100">
                                <Plus className="group-data-[active]:rotate-90 transition-all duration-300 w-5 h-5" />
                              </span>
                            </AccordionHeader>
                          </TimelineContent>
                          <TimelineContent
                            as="div"
                            animationNum={categoryIndex * 10 + index + 1}
                            timelineRef={faqRef}
                            customVariants={revealVariants}
                          >
                            <AccordionPanel
                              className="space-y-4 w-full mx-auto bg-white"
                              articleClassName="pt-3 px-6 pb-2 bg-white"
                            >
                              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                                {faq.answer}
                              </p>
                            </AccordionPanel>
                          </TimelineContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </TimelineContent>
                )
              },
            )}
          </div>
        )}
      </div>
    </section>
  )
}
