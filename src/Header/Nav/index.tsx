'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { SearchIcon, Menu, X } from 'lucide-react'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []
  const [hovered, setHovered] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-1 items-center" onMouseLeave={() => setHovered(null)}>
        {navItems.map(({ link }, i) => {
          return (
            <div
              key={i}
              className="relative"
              onMouseEnter={() => setHovered(i)}
            >
              {hovered === i && (
                <motion.div
                  layoutId="hovered"
                  className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
                />
              )}
              <div className="relative z-20 px-4 py-2">
                <CMSLink {...link} appearance="link" className="text-neutral-600 dark:text-neutral-300 no-underline" />
              </div>
            </div>
          )
        })}
        <div
          className="relative"
          onMouseEnter={() => setHovered(navItems.length)}
        >
          {hovered === navItems.length && (
            <motion.div
              layoutId="hovered"
              className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
            />
          )}
          <Link href="/search" className="relative z-20 flex items-center px-4 py-2">
            <span className="sr-only">Search</span>
            <SearchIcon className="w-5 text-neutral-600 dark:text-neutral-300" />
          </Link>
        </div>
      </nav>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-neutral-600 dark:text-neutral-300"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 mx-4 bg-white dark:bg-neutral-950 rounded-2xl shadow-lg border border-neutral-200 dark:border-neutral-800 md:hidden"
          >
            <nav className="flex flex-col p-4">
              {navItems.map(({ link }, i) => (
                <div key={i} className="border-b border-neutral-200 dark:border-neutral-800 last:border-0">
                  <div className="py-3 px-2">
                    <CMSLink
                      {...link}
                      appearance="link"
                      className="text-neutral-600 dark:text-neutral-300 no-underline text-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    />
                  </div>
                </div>
              ))}
              <Link
                href="/search"
                className="py-3 px-2 flex items-center gap-2 text-neutral-600 dark:text-neutral-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                <SearchIcon className="w-5 h-5" />
                <span>Search</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
