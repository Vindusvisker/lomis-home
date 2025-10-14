'use client'
import React, { useEffect } from 'react'
import { useTheme } from '@/providers/Theme'

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme()

  useEffect(() => {
    // Force light theme for all services pages
    setTheme('light')
  }, [setTheme])

  return <div className="bg-background">{children}</div>
}
