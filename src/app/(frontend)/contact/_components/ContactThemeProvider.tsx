'use client'
import { useEffect } from 'react'
import { useTheme } from '@/providers/Theme'

export default function ContactThemeProvider({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme()

  useEffect(() => {
    setTheme('light')
  }, [setTheme])

  return <>{children}</>
}
