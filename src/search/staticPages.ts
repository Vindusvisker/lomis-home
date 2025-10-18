// Static/hardcoded pages that should be searchable
// Excludes: terms, privacy, cookies

export interface StaticPage {
  title: string
  slug: string
  description: string
  keywords: string[]
  content: string // Full text content from the page
}

export const staticPages: StaticPage[] = [
  {
    title: 'Hjem',
    slug: '',
    description: 'Velkommen til Lomis - din partner for webutvikling og digitale løsninger. Vi lager moderne nettsider for bedrifter som vil vokse online.',
    keywords: ['hjem', 'lomis', 'webutvikling', 'hjemmeside', 'digitale løsninger', 'nettside', 'web', 'design', 'utvikling', 'bedrift', 'online'],
    content: 'Vi får bedriften din på nett. Vi i Lomis kan ferdigstille nettsiden din på én uke, uten oppstartskostnad. Hosting, drift og support inkludert. Ta en prat med oss.',
  },
  {
    title: 'Tjenester',
    slug: 'services',
    description: 'Alt du trenger for en vellykket nettside. Fra design og utvikling til drift og vedlikehold, vi tilbyr komplette løsninger for din digitale tilstedeværelse. Nettdesign, drift og vedlikehold, tilleggstjenester og reseller program.',
    keywords: ['tjenester', 'services', 'webutvikling', 'drift', 'vedlikehold', 'nettdesign', 'webdesign', 'responsivt', 'seo', 'oppdateringer', 'sikkerhet', 'support', 'booking', 'e-handel', 'integrasjoner', 'reseller', 'provisjon'],
    content: 'VÅRE TJENESTER. Alt du trenger for en vellykket nettside. Fra design og utvikling til drift og vedlikehold, vi tilbyr komplette løsninger for din digitale tilstedeværelse. Nettdesign - Profesjonelle nettsider skreddersydd for din bedrift. Moderne design som konverterer besøkende til kunder. Responsivt design, SEO-optimalisert, Hurtig levering. Drift og Vedlikehold - Hold nettsiden din oppdatert, sikker og rask med vår månedlige driftsløsning. Oppdateringer, Sikkerhet, Support. Tilleggstjenester - Utvid funksjonaliteten med våre tilleggstjenester som booking, e-handel og mer. Booking, E-handel, Integrasjoner. Bli Reseller - Selg våre tjenester til dine kunder og tjen provisjon på hvert salg. Høy provisjon, Full support, Marketing-materiell.',
  },
  {
    title: 'Nettdesign',
    slug: 'services/webdesign',
    description: 'Profesjonelle nettsider skreddersydd for din bedrift. Moderne design som konverterer besøkende til kunder. Responsivt design, SEO-optimalisert, hurtig levering.',
    keywords: ['nettdesign', 'webdesign', 'design', 'utvikling', 'web', 'responsiv', 'mobil', 'seo', 'optimalisert', 'moderne', 'profesjonell', 'bedrift', 'kunder', 'konvertering'],
    content: 'Nettdesign. Profesjonelle nettsider skreddersydd for din bedrift. Moderne design som konverterer besøkende til kunder. Responsivt design, SEO-optimalisert, Hurtig levering.',
  },
  {
    title: 'Drift og Vedlikehold',
    slug: 'services/maintenance',
    description: 'Hold nettsiden din oppdatert, sikker og rask med vår månedlige driftsløsning. Oppdateringer, sikkerhet, support.',
    keywords: ['drift', 'vedlikehold', 'maintenance', 'support', 'oppdateringer', 'sikkerhet', 'sikker', 'rask', 'månedlig', 'løsning', 'service'],
    content: 'Drift og Vedlikehold. Hold nettsiden din oppdatert, sikker og rask med vår månedlige driftsløsning. Oppdateringer, Sikkerhet, Support.',
  },
  {
    title: 'Tilleggstjenester',
    slug: 'services/add-ons',
    description: 'Utvid funksjonaliteten med våre tilleggstjenester som booking, e-handel og mer. Booking, e-handel, integrasjoner.',
    keywords: ['tillegg', 'add-ons', 'ekstra', 'tjenester', 'tilleggstjenester', 'booking', 'e-handel', 'webshop', 'nettbutikk', 'integrasjoner', 'funksjonalitet'],
    content: 'Tilleggstjenester. Utvid funksjonaliteten med våre tilleggstjenester som booking, e-handel og mer. Booking, E-handel, Integrasjoner.',
  },
  {
    title: 'Bli Reseller',
    slug: 'services/reseller',
    description: 'Selg våre tjenester til dine kunder og tjen provisjon på hvert salg. Høy provisjon, full support, marketing-materiell.',
    keywords: ['reseller', 'partner', 'samarbeid', 'forhandler', 'provisjon', 'salg', 'kunder', 'support', 'marketing', 'materiell', 'tjen', 'penger'],
    content: 'Bli Reseller. Selg våre tjenester til dine kunder og tjen provisjon på hvert salg. Høy provisjon, Full support, Marketing-materiell.',
  },
  {
    title: 'Referanser',
    slug: 'references',
    description: 'Se våre tidligere prosjekter og fornøyde kunder. Portefølje med nettsider og løsninger vi har levert.',
    keywords: ['referanser', 'prosjekter', 'portefølje', 'kunder', 'arbeid', 'tidligere', 'fornøyde', 'case', 'eksempler', 'nettsider', 'løsninger'],
    content: 'Referanser. Se våre tidligere prosjekter og fornøyde kunder. Portefølje med nettsider og løsninger vi har levert.',
  },
  {
    title: 'Hjelp',
    slug: 'help',
    description: 'Finn hjelp og støtte for våre tjenester. FAQ, support og dokumentasjon.',
    keywords: ['hjelp', 'help', 'support', 'assistanse', 'faq', 'spørsmål', 'svar', 'dokumentasjon', 'guide', 'kundeservice'],
    content: 'Hjelp. Finn hjelp og støtte for våre tjenester. FAQ, support og dokumentasjon.',
  },
  {
    title: 'FAQ',
    slug: 'help/faq',
    description: 'Ofte stilte spørsmål og svar. Finn raskt svar på vanlige spørsmål om våre tjenester, priser og levering.',
    keywords: ['faq', 'spørsmål', 'svar', 'hjelp', 'vanlige spørsmål', 'ofte', 'stilte', 'pris', 'levering', 'betaling', 'tjenester', 'info'],
    content: 'FAQ - Ofte stilte spørsmål. Finn raskt svar på vanlige spørsmål om våre tjenester, priser og levering.',
  },
  {
    title: 'Support',
    slug: 'help/support',
    description: 'Kontakt vår support for hjelp. Vi hjelper deg med tekniske spørsmål og problemer.',
    keywords: ['support', 'hjelp', 'kundeservice', 'assistanse', 'kontakt', 'teknisk', 'problem', 'feil', 'bug'],
    content: 'Support. Kontakt vår support for hjelp. Vi hjelper deg med tekniske spørsmål og problemer.',
  },
  {
    title: 'Dokumentasjon',
    slug: 'help/documentation',
    description: 'Teknisk dokumentasjon og guider. Lær hvordan du bruker din nettside og alle funksjonene.',
    keywords: ['dokumentasjon', 'guider', 'manualer', 'instruksjoner', 'teknisk', 'bruke', 'funksjoner', 'opplæring', 'tutorial', 'guide'],
    content: 'Dokumentasjon. Teknisk dokumentasjon og guider. Lær hvordan du bruker din nettside og alle funksjonene.',
  },
  {
    title: 'Kontakt',
    slug: 'contact',
    description: 'Ta kontakt med oss for spørsmål eller tilbud. Send oss en melding så svarer vi så raskt som mulig.',
    keywords: ['kontakt', 'contact', 'epost', 'email', 'telefon', 'henvendelse', 'melding', 'spørsmål', 'tilbud', 'forespørsel', 'prat'],
    content: 'Kontakt oss. Ta kontakt med oss for spørsmål eller tilbud. Send oss en melding så svarer vi så raskt som mulig.',
  },
  {
    title: 'Artikler',
    slug: 'posts',
    description: 'Les våre artikler og blogginnlegg om webutvikling, design og digitale løsninger.',
    keywords: ['artikler', 'blogg', 'posts', 'innlegg', 'nyheter', 'tips', 'råd', 'guide', 'tutorial', 'web', 'design', 'utvikling'],
    content: 'Artikler. Les våre artikler og blogginnlegg om webutvikling, design og digitale løsninger.',
  },
  {
    title: 'Prosjekter',
    slug: 'projects',
    description: 'Våre prosjekter og arbeider. Se hva vi har laget for andre bedrifter.',
    keywords: ['prosjekter', 'projects', 'arbeid', 'portefølje', 'case', 'eksempler', 'bedrifter', 'nettsider', 'løsninger'],
    content: 'Prosjekter. Våre prosjekter og arbeider. Se hva vi har laget for andre bedrifter.',
  },
]

export function searchStaticPages(query: string): StaticPage[] {
  if (!query || query.trim().length === 0) {
    return []
  }

  const searchTerm = query.toLowerCase().trim()

  return staticPages.filter((page) => {
    // Search in title
    if (page.title.toLowerCase().includes(searchTerm)) {
      return true
    }

    // Search in description
    if (page.description.toLowerCase().includes(searchTerm)) {
      return true
    }

    // Search in content
    if (page.content.toLowerCase().includes(searchTerm)) {
      return true
    }

    // Search in keywords
    if (page.keywords.some((keyword) => keyword.toLowerCase().includes(searchTerm))) {
      return true
    }

    // Search in slug
    if (page.slug.toLowerCase().includes(searchTerm)) {
      return true
    }

    return false
  })
}
