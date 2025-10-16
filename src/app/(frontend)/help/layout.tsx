import type { Metadata } from 'next'
import HelpThemeProvider from './_components/HelpThemeProvider'

export const metadata: Metadata = {
  title: 'Hjelp | Lomis',
  description: 'Få hjelp og support for dine spørsmål om Lomis sine tjenester.',
}

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return <HelpThemeProvider>{children}</HelpThemeProvider>
}
