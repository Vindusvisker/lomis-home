import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dokumentasjon | Lomis',
  description: 'Teknisk dokumentasjon og guider for Lomis sine tjenester.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
