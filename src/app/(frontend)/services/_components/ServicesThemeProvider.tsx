'use client'
import { useEffect } from 'react'
import { useTheme } from '@/providers/Theme'

export default function ServicesThemeProvider({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme()

  useEffect(() => {
    setTheme('light')
  }, [setTheme])

  return <div className="bg-background">{children}</div>
}
