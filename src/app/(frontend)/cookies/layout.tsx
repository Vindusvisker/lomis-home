import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookiepolicy | Lomis',
  description: 'Informasjon om hvordan Lomis bruker cookies og sporingsteknologi',
}

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
