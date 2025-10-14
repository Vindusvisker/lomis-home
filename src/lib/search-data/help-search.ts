export type SearchCategory = 'faq' | 'support' | 'documentation' | 'help-page'

export interface SearchItem {
  id: string
  title: string
  description?: string
  category: SearchCategory
  url: string
  keywords?: string[]
}

export const helpSearchData: SearchItem[] = [
  // FAQ Questions
  {
    id: 'faq-pricing-1',
    title: 'Hvorfor er abonnement en bedre løsning enn å betale et byrå én gang?',
    description: 'Tradisjonelle byråer tar ofte 15-30 000 kr upfront for en nettside. Hos oss betaler du bare en lav månedspris...',
    category: 'faq',
    url: '/help/faq#pricing-1',
    keywords: ['abonnement', 'pris', 'byrå', 'kostnad', 'betaling'],
  },
  {
    id: 'faq-getting-started-1',
    title: 'Kan jeg ikke bare lage en nettside selv?',
    description: 'Jo, det kan du. Men de fleste småbedrifter har ikke tid eller lyst til å bruke titalls timer...',
    category: 'faq',
    url: '/help/faq#getting-started-1',
    keywords: ['diy', 'selv', 'lage', 'tid', 'enkel'],
  },
  {
    id: 'faq-technical-1',
    title: 'Kan jeg tilpasse siden selv etter at den er satt opp?',
    description: 'Ja! Du får et brukervennlig CMS (Payload) med guider og enkle moduler...',
    category: 'faq',
    url: '/help/faq#technical-1',
    keywords: ['cms', 'tilpasse', 'redigere', 'payload', 'oppdatere'],
  },
  {
    id: 'faq-technical-2',
    title: 'Hvilken plattform bygger dere nettsidene i?',
    description: 'Vi bruker moderne webteknologi (Next.js + Payload CMS) i stedet for WordPress...',
    category: 'faq',
    url: '/help/faq#technical-2',
    keywords: ['nextjs', 'payload', 'teknologi', 'plattform', 'wordpress'],
  },
  {
    id: 'faq-pricing-2',
    title: 'Hva skjer hvis jeg trenger mer enn det som er inkludert?',
    description: 'Én time support hver måned er inkludert. Hvis du trenger større endringer...',
    category: 'faq',
    url: '/help/faq#pricing-2',
    keywords: ['support', 'timer', 'ekstra', 'features', 'pris'],
  },
  {
    id: 'faq-pricing-3',
    title: 'Er det bindingstid på abonnementet?',
    description: 'Nei, kun én måneds oppsigelse. Du betaler så lenge du ønsker å bruke løsningen...',
    category: 'faq',
    url: '/help/faq#pricing-3',
    keywords: ['bindingstid', 'oppsigelse', 'kontrakt', 'månedlig'],
  },
  {
    id: 'faq-technical-3',
    title: 'Hvordan fungerer domenet?',
    description: 'Enten kan vi registrere domene for deg og håndtere alt det tekniske...',
    category: 'faq',
    url: '/help/faq#technical-3',
    keywords: ['domene', 'dns', 'registrering', 'url'],
  },
  {
    id: 'faq-getting-started-2',
    title: 'Hvor lang tid tar det å få nettsiden ferdig?',
    description: 'Vanlig leveringstid er én uke. Vi setter opp en ferdig nettside basert på din bedrift...',
    category: 'faq',
    url: '/help/faq#getting-started-2',
    keywords: ['leveringstid', 'uke', 'ferdig', 'oppstart'],
  },
  {
    id: 'faq-pricing-4',
    title: 'Hva koster det egentlig?',
    description: 'De første 3 månedene betaler du kun 150 kr/mnd. Etter det koster abonnementet 999 kr/mnd...',
    category: 'faq',
    url: '/help/faq#pricing-4',
    keywords: ['pris', 'kostnad', '999', '150', 'månedspris'],
  },
  {
    id: 'faq-technical-4',
    title: 'Hva skiller dere fra byråer som Nettsmed?',
    description: 'Vi bygger ikke på WordPress eller Elementor. Vi har utviklet vårt eget moderne system...',
    category: 'faq',
    url: '/help/faq#technical-4',
    keywords: ['forskjell', 'byråer', 'nettsmed', 'moderne', 'wordpress'],
  },
  {
    id: 'faq-pricing-5',
    title: 'Hva skjer hvis jeg slutter å betale?',
    description: 'Slutter du å betale, avsluttes abonnementet og nettsiden tas ned...',
    category: 'faq',
    url: '/help/faq#pricing-5',
    keywords: ['avslutte', 'stoppe', 'betaling', 'eierskap', 'innhold'],
  },

  // Support Page
  {
    id: 'support-page',
    title: 'Kontakt Support',
    description: 'Send oss en melding via kontaktskjema eller ta kontakt direkte via e-post eller telefon',
    category: 'support',
    url: '/help/support',
    keywords: ['kontakt', 'support', 'hjelp', 'epost', 'telefon', 'melding'],
  },

  // Documentation Page
  {
    id: 'documentation-page',
    title: 'Dokumentasjon & Guider',
    description: 'Utforsk våre omfattende guider og lær alt om hvordan du får mest mulig ut av din nettside',
    category: 'documentation',
    url: '/help/documentation',
    keywords: ['dokumentasjon', 'guide', 'læring', 'tutorial', 'manualer'],
  },

  // Help Center Main Page
  {
    id: 'help-center',
    title: 'Hjelpesenter',
    description: 'Velkommen til vårt hjelpesenter. Her finner du svar på spørsmål, support og dokumentasjon',
    category: 'help-page',
    url: '/help',
    keywords: ['hjelp', 'support', 'faq', 'dokumentasjon', 'hjelpesenter'],
  },
]

// Helper function to search through help data
export function searchHelpData(query: string): SearchItem[] {
  if (!query || query.trim() === '') {
    return helpSearchData
  }

  const lowerQuery = query.toLowerCase()

  return helpSearchData.filter((item) => {
    // Search in title
    if (item.title.toLowerCase().includes(lowerQuery)) {
      return true
    }

    // Search in description
    if (item.description?.toLowerCase().includes(lowerQuery)) {
      return true
    }

    // Search in keywords
    if (item.keywords?.some((keyword) => keyword.toLowerCase().includes(lowerQuery))) {
      return true
    }

    return false
  })
}

// Helper to get items by category
export function getHelpDataByCategory(category: SearchCategory): SearchItem[] {
  return helpSearchData.filter((item) => item.category === category)
}

// Export for combobox usage with search keywords
export function getComboboxData() {
  return helpSearchData.map((item) => ({
    label: item.title,
    value: item.id,
    url: item.url,
    description: item.description,
    // Combine title, description, and keywords for comprehensive search
    searchTerms: [
      item.title.toLowerCase(),
      item.description?.toLowerCase() || '',
      ...(item.keywords?.map(k => k.toLowerCase()) || []),
    ].join(' '),
  }))
}
