import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ | Lomis',
  description: 'Ofte stilte spørsmål om Lomis og våre nettsideløsninger.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
