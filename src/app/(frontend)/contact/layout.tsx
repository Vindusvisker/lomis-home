import type { Metadata } from 'next'
import ContactThemeProvider from './_components/ContactThemeProvider'

export const metadata: Metadata = {
  title: 'Kontakt | Lomis',
  description: 'Ta kontakt med Lomis for å diskutere dine nettsidesbehov. Vi tilbyr profesjonelle nettløsninger skreddersydd for din bedrift.',
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <ContactThemeProvider>{children}</ContactThemeProvider>
}
