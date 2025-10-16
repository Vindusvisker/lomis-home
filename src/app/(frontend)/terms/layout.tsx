import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Vilkår for bruk | Lomis',
  description: 'Vilkår og betingelser for bruk av Lomis sine tjenester',
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
