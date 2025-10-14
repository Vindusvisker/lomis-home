'use client'
import React, { useEffect } from 'react'
import { DocumentationHero, DocumentationGrid, ComingSoon } from './_components'
import { Poppins } from 'next/font/google'
import { useTheme } from '@/providers/Theme'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export default function DocumentationPage() {
  const { setTheme } = useTheme()

  useEffect(() => {
    // Force light theme on documentation page
    setTheme('light')
  }, [setTheme])

  return (
    <div className={poppins.className}>
      <DocumentationHero />
      <ComingSoon />
      {/* <DocumentationGrid /> - Uncomment when ready to add actual documentation */}
    </div>
  )
}
