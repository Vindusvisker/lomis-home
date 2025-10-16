import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tilleggstjenester | Lomis',
  description: 'Utvid funksjonaliteten med våre tilleggstjenester som booking, e-handel og integrasjoner.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
