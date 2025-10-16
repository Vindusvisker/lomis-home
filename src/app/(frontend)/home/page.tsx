'use client'
import React, { useEffect } from 'react'
import { Hero, Projects1, Feature1, About } from './_components'
import Pricing from './_components/Pricing'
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
      <Feature1 />
      <Testimonials1 />
      <Projects1 />
      <About />
      <Pricing />
    </div>
  )
}
