'use client'
import React, { useEffect, useState } from 'react'
import { FaqHero, FaqSection, FaqCta } from './_components'
import { Poppins } from 'next/font/google'
import { useTheme } from '@/providers/Theme'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export type FAQItem = {
  question: string
  answer: string
  category: 'pricing' | 'technical' | 'getting-started'
}

const faqData: FAQItem[] = [
  {
    question: 'Hvorfor er abonnement en bedre løsning enn å betale et byrå én gang?',
    answer:
      'Tradisjonelle byråer tar ofte 15-30 000 kr upfront for en nettside. Hos oss betaler du bare en lav månedspris, og alt er inkludert: oppsett, hosting, drift og support. Du slipper å bekymre deg for tekniske feil eller dyre oppdateringer, vi tar oss av alt fortløpende.',
    category: 'pricing',
  },
  {
    question: 'Kan jeg ikke bare lage en nettside selv?',
    answer:
      'Jo, det kan du. Men de fleste småbedrifter har ikke tid eller lyst til å bruke titalls timer på å lære design, SEO, sikkerhet og drift. Med Nett-Stillaset får du en ferdig løsning på én uke, bygget med moderne teknologi og optimalisert fra start.',
    category: 'getting-started',
  },
  {
    question: 'Kan jeg tilpasse siden selv etter at den er satt opp?',
    answer:
      'Ja! Du får et brukervennlig CMS (Payload) med guider og enkle moduler. Der kan du legge til bloggposter, oppdatere tekst og bilder selv helt uten tekniske kunnskaper. Trenger du større endringer, kan du kontakte oss for support eller nye features.',
    category: 'technical',
  },
  {
    question: 'Hvilken plattform bygger dere nettsidene i?',
    answer:
      'Vi bruker moderne webteknologi (Next.js + Payload CMS) i stedet for WordPress og Elementor. Det betyr lynrask ytelse, bedre sikkerhet og fleksibilitet for fremtiden. Du får et system som er bygget for 2025, ikke 2010.',
    category: 'technical',
  },
  {
    question: 'Hva skjer hvis jeg trenger mer enn det som er inkludert?',
    answer:
      'Én time support hver måned er inkludert. Hvis du trenger større endringer eller nye features, avtaler vi pris på forhånd (750–1500 kr/time avhengig av omfang). Du kan også få én gratis feature ved oppstart – som for eksempel en ekstra infoside, booking eller nyhetsbrev.',
    category: 'pricing',
  },
  {
    question: 'Er det bindingstid på abonnementet?',
    answer:
      'Nei, kun én måneds oppsigelse. Du betaler så lenge du ønsker å bruke løsningen. Hvis du ønsker å avslutte, kan du få med deg innhold og domene.',
    category: 'pricing',
  },
  {
    question: 'Hvordan fungerer domenet?',
    answer:
      'Enten kan vi registrere domene for deg og håndtere alt det tekniske, eller så kan du beholde det selv og vi setter opp siden på ditt eksisterende domene. Du velger hva som passer best',
    category: 'technical',
  },
  {
    question: 'Hvor lang tid tar det å få nettsiden ferdig?',
    answer:
      'Vanlig leveringstid er én uke. Vi setter opp en ferdig nettside basert på din bedrift, som vi kan tilpasse videre med farger, bilder og tekst.',
    category: 'getting-started',
  },
  {
    question: 'Hva koster det egentlig?',
    answer:
      'De første 3 månedene betaler du kun 150 kr/mnd. Etter det koster abonnementet 999 kr/mnd, og da er alt inkludert: hosting, drift, sikkerhet og support. Du kan også velge å betale kvartalsvis eller årlig.',
    category: 'pricing',
  },
  {
    question: 'Hva skiller dere fra byråer som Nettsmed?',
    answer:
      'Vi bygger ikke på WordPress eller Elementor. Vi har utviklet vårt eget moderne system som gir raskere sider, enklere drift og høyere sikkerhet. Hos oss snakker du direkte med utvikleren, ikke et mellomledd. Du får personlig service og et system som vokser med deg.',
    category: 'technical',
  },
  {
    question: 'Hva skjer hvis jeg slutter å betale?',
    answer:
      'Slutter du å betale, avsluttes abonnementet og nettsiden tas ned. Domenet ditt får du beholde, og alt innholdet kan eksporteres slik at du eier tekst og bilder. Selve systemet (kode og plattform) er en del av tjenesten vår og følger ikke med videre.',
    category: 'pricing',
  },
]

export default function FaqPage() {
  const { setTheme } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredFaqs, setFilteredFaqs] = useState<FAQItem[]>(faqData)

  useEffect(() => {
    // Force light theme on FAQ page
    setTheme('light')
  }, [setTheme])

  useEffect(() => {
    // Filter FAQs based on search query
    if (searchQuery.trim() === '') {
      setFilteredFaqs(faqData)
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = faqData.filter(
        (faq) =>
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query),
      )
      setFilteredFaqs(filtered)
    }
  }, [searchQuery])

  return (
    <div className={poppins.className}>
      <FaqHero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <FaqSection faqs={filteredFaqs} />
      <FaqCta />
    </div>
  )
}
