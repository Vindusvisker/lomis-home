import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Drift og Vedlikehold | Lomis',
  description: 'Hold nettsiden din oppdatert, sikker og rask med vår månedlige driftsløsning.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
