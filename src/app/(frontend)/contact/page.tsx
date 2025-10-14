'use client'
import React from 'react'
import { ContactHero, CalendarWidget, ContactInfo } from './_components'
import { Poppins } from 'next/font/google'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export default function ContactPage() {
  return (
    <div className={poppins.className}>
      <ContactHero />
      <div className="bg-gradient-to-b from-white to-neutral-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <CalendarWidget />
            <ContactInfo />
          </div>
        </div>
      </div>
    </div>
  )
}
