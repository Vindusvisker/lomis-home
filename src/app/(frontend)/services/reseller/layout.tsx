import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bli Reseller | Lomis',
  description: 'Selg våre tjenester til dine kunder og tjen provisjon på hvert salg.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
