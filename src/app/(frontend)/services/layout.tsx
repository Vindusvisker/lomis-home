import type { Metadata } from 'next'
import ServicesThemeProvider from './_components/ServicesThemeProvider'

export const metadata: Metadata = {
  title: 'Tjenester | Lomis',
  description: 'Se alle våre tjenester for nettdesign, drift, vedlikehold og mer.',
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <ServicesThemeProvider>{children}</ServicesThemeProvider>
}
