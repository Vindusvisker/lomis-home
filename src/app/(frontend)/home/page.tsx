'use client'
import React, { useEffect } from 'react'
import { Hero, Projects1, Feature1, About, HowItWorks } from './_components'
import FAQ from './_components/FAQ'
import Testimonials1 from "./_components/Testimonials1";
import { useTheme } from '@/providers/Theme'

export default function HomePage() {
  const { setTheme } = useTheme()

  useEffect(() => {
    // Force light theme on home page
    setTheme('light')
  }, [setTheme])

  return (
    <div>
      <Hero localTheme="light" />
      <HowItWorks />
      <Feature1 />
      <Testimonials1 />
      <Projects1 />
      <About />
      <FAQ />
    </div>
  )
}
