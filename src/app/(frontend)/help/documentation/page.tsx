'use client'
import React from 'react'
import { DocumentationHero, DocumentationGrid, ComingSoon } from './_components'

export default function DocumentationPage() {
  return (
    <div>
      <DocumentationHero />
      <ComingSoon />
      {/* <DocumentationGrid /> - Uncomment when ready to add actual documentation */}
    </div>
  )
}
