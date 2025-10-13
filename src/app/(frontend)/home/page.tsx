'use client'
import React, { useEffect } from 'react'
import { Hero, Projects1, Feature1, About, FAQ } from './_components'
import Pricing from './_components/Pricing'
import { Poppins } from 'next/font/google'
import { useTheme } from '@/providers/Theme'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export default function HomePage() {
  const { setTheme } = useTheme()

  useEffect(() => {
    // Force light theme on home page
    setTheme('light')
  }, [setTheme])

  return (
    <div className={poppins.className}>
      <Hero localTheme="light" />
      <Feature1 />
      <Projects1 />
      <About />
      <Pricing />
      <FAQ />
    </div>
  )
}
