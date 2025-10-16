import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Support | Lomis',
  description: 'Få support og hjelp fra Lomis sitt team.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
