'use client'
import React from 'react'
import { ContactHero, CalendarWidget, ContactInfo, ContactForm } from './_components'

export default function ContactPage() {
  return (
    <div>
      <ContactHero />
      <div className="bg-background">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-10 py-20 space-y-20">
          {/* Calendar and Contact Info */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <CalendarWidget />
            <ContactInfo />
          </div>

          {/* Contact Form */}
          <div className="w-full max-w-3xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
