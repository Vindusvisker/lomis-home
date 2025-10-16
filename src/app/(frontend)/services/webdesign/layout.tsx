import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nettdesign | Lomis',
  description: 'Profesjonelle nettsider skreddersydd for din bedrift. Moderne design som konverterer besøkende til kunder.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
