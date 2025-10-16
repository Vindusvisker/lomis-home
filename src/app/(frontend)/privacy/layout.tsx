import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Personvernerklæring | Lomis',
  description: 'Personvernerklæring for Lomis - hvordan vi samler inn og behandler dine personopplysninger',
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
