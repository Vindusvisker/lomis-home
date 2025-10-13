'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'
import { Banner } from '@/components/ui/banner'
import { ArrowUpRight } from 'lucide-react'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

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
      <header className="container relative z-20   " {...(theme ? { 'data-theme': theme } : {})}>
        <div className="py-8 flex justify-between">
          <Link href="/">
            <Logo loading="eager" priority="high" className="invert dark:invert-0" />
          </Link>
          <HeaderNav data={data} />
        </div>
      </header>
    </>
  )
}
