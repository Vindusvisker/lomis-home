'use client'
import React, { useEffect } from 'react'
import { useTheme } from '@/providers/Theme'

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme()

  useEffect(() => {
    // Force light theme for all help pages
    setTheme('light')
  }, [setTheme])

  return <>{children}</>
}
