'use client'
import React from 'react'
import { DocumentationHero, DocumentationGrid, ComingSoon } from './_components'
import { Poppins } from 'next/font/google'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export default function DocumentationPage() {
  return (
    <div className={poppins.className}>
      <DocumentationHero />
      <ComingSoon />
      {/* <DocumentationGrid /> - Uncomment when ready to add actual documentation */}
    </div>
  )
}
