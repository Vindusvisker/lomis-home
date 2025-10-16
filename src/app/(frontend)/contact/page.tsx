'use client'
import React from 'react'
import { ContactHero, CalendarWidget, ContactInfo } from './_components'

export default function ContactPage() {
  return (
    <div>
      <ContactHero />
      <div className="bg-background">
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
