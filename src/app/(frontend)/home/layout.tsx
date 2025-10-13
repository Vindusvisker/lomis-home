'use client'
import React from 'react'
import { Banner } from '@/components/ui/banner'
import { ArrowUpRight } from 'lucide-react'

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Banner
        variant="rainbow"
        className="h-11 md:text-base sm:text-sm text-xs z-50 relative"
        href="https://pro.ui-layouts.com"
        target="_blank"
      >
        <p className="group-hover:underline underline-offset-4 flex flex-wrap gap-1 items-center">
          <picture>
            <source
              srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.webp"
              type="image/webp"
            />
            <img
              src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif"
              alt="🚀"
              className="w-6 h-6"
              width="32"
              height="32"
            />
          </picture>
          Ship faster with{" "}
          <span className="font-semibold">UI-Layouts Pro</span>
          <span className="md:inline-block hidden">
            – 50+ Tailwind & React components for production-ready UIs
          </span>
        </p>
        <ArrowUpRight
          className="size-5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 ease-out shrink-0"
          strokeWidth={2}
        />
      </Banner>
      {children}
    </>
  )
}
