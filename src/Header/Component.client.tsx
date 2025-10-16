'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'
import { cn } from '@/utilities/ui'

import type { Header } from '@/payload-types'
import type { NavPost } from './Component'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'
import { Banner } from '@/components/ui/banner'
import { ArrowUpRight } from 'lucide-react'

interface HeaderClientProps {
  data: Header
  posts: NavPost[]
  projects: NavPost[]
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data, posts, projects }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState<boolean>(false)

  useEffect(() => {
    // Force light theme on home, help, and contact pages
    const isHomePage = pathname === '/' || pathname === '/home'
    const isHelpPage = pathname?.startsWith('/help')
    const isContactPage = pathname === '/contact'

    if (isHomePage || isHelpPage || isContactPage) {
      setHeaderTheme('light')
    } else {
      setHeaderTheme(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (latest > 100) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  })

  return (
    <>
      <Banner
        variant="rainbow"
        className="h-11 md:text-base sm:text-sm text-xs z-50 relative"
        href="/contact"
        target="_self"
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
          Introduksjonstilbud:{" "}
          <span className="font-semibold">Ingen oppstartskostnad</span>
          <span className="md:inline-block hidden">
          {" "}, ferdig på én uke. Kontakt for en uforpliktet prat
          </span>
        </p>
        <ArrowUpRight
          className="size-5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 ease-out shrink-0"
          strokeWidth={2}
        />
      </Banner>
      <div
        ref={ref}
        className="sticky inset-x-0 top-0 z-[90] w-full"
        {...(theme ? { 'data-theme': theme } : {})}
      >
        <motion.header
          initial={false}
          animate={{
            backdropFilter: visible ? 'blur(10px)' : 'none',
            boxShadow: visible
              ? '0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset'
              : 'none',
            width: visible ? '85%' : '100%',
            maxWidth: visible ? '80rem' : '96rem',
            y: visible ? 20 : 0,
          }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 50,
          }}
          className={cn(
            'relative mx-auto rounded-full bg-transparent px-4 transition-colors duration-200',
            visible && 'bg-card/80',
          )}
        >
          <div className="py-2 lg:py-4 flex justify-between items-center">
            <Link href="/" className="relative z-20">
              <Logo loading="eager" priority="high" className="scale-75 lg:scale-100" />
            </Link>
            <HeaderNav data={data} posts={posts} projects={projects} />
          </div>
        </motion.header>
      </div>
    </>
  )
}
