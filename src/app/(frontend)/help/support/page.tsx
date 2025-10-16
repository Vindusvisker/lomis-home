'use client'
import React from 'react'
import { SupportHero, SupportForm, ContactMethods } from './_components'

export default function SupportPage() {
  return (
    <div>
      <SupportHero />
      <div className="bg-background">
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
