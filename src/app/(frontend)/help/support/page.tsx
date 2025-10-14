'use client'
import React, { useEffect } from 'react'
import { SupportHero, SupportForm, ContactMethods } from './_components'
import { Poppins } from 'next/font/google'
import { useTheme } from '@/providers/Theme'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export default function SupportPage() {
  const { setTheme } = useTheme()

  useEffect(() => {
    // Force light theme on support page
    setTheme('light')
  }, [setTheme])

  return (
    <div className={poppins.className}>
      <SupportHero />
      <div className="bg-gradient-to-b from-white to-neutral-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <SupportForm />
            <ContactMethods />
          </div>
        </div>
      </div>
    </div>
  )
}
