'use client'
import React from 'react'
import { Hero, Projects1, Feature1, About, FAQ } from './_components'
import { Poppins } from 'next/font/google'
import { useTheme } from '@/providers/Theme'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export default function HomePage() {
  const { theme } = useTheme()

  return (
    <div className={poppins.className}>
      <Hero localTheme={theme || 'light'} />
      <Feature1 />
      <Projects1 />
      <About />
      <FAQ />
    </div>
  )
}
