import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hjem | Lomis',
  description: 'Lomis - Profesjonelle nettsider skreddersydd for din bedrift.',
}

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
