'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

import type { Header as HeaderType } from '@/payload-types'
import type { NavPost } from '../Component'

import Link from 'next/link'
import { SearchIcon, Menu, X, ChevronDown } from 'lucide-react'
import Image from 'next/image'

// Hardcoded menu structure with dropdown support
const staticMenuItems = [
  {
    title: 'Tjenester',
    href: '/services',
    dropdown: [
      { title: 'Nettdesign', href: '/services/webdesign' },
      { title: 'Drift og Vedlikehold', href: '/services/maintenance' },
      { title: 'Tilleggstjenester', href: '/services/add-ons' },
      { title: 'Vil du bli reseller?', href: '/services/reseller' },
    ],
  },
  { title: 'Referanser', href: '/references' },
  {
    title: 'Hjelp',
    href: '/help',
    dropdown: [
      { title: 'FAQ', href: '/help/faq' },
      { title: 'Support', href: '/help/support' },
      { title: 'Dokumentasjon', href: '/help/documentation' },
    ],
    },
  { title: 'Om-oss', href: '/#about' },
  { title: 'Kontakt', href: '/contact' },
]

interface HeaderNavProps {
  data: HeaderType
  posts: NavPost[]
  projects: NavPost[]
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ posts, projects }) => {
  const [active, setActive] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Build dynamic menu items
  const menuItems = [
    staticMenuItems[0], // Tjenester
    staticMenuItems[1], // Referanser
    {
      title: 'Prosjekter',
      href: '/projects',
      dynamicDropdown: projects,
    },
    {
      title: 'Artikler',
      href: '/posts',
      dynamicDropdown: posts,
    },
    ...staticMenuItems.slice(2), // Hjelp, Om oss, Kontakt
  ]

  return (
    <>
      {/* Desktop Nav */}
      <nav className="hidden lg:flex gap-1 items-center" onMouseLeave={() => setActive(null)}>
        {menuItems.map((item, i) => (
          <div key={i} className="relative" onMouseEnter={() => setActive(item.title)}>
            {active === item.title && (
              <motion.div
                layoutId="navbar-hover"
                className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <div className="cursor-pointer text-neutral-600 dark:text-neutral-300 px-2 lg:px-4 py-2 relative z-10 flex items-center gap-1 text-sm lg:text-base">
              <Link href={item.href} className="no-underline hover:opacity-90">
                {item.title}
              </Link>
              {('dropdown' in item || 'dynamicDropdown' in item) && (
                <motion.div
                  animate={{ rotate: active === item.title ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-3 h-3 lg:w-4 lg:h-4" />
                </motion.div>
              )}
            </div>
            <AnimatePresence>
              {active !== null && active === item.title && ('dropdown' in item || 'dynamicDropdown' in item) && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="absolute top-full left-0 mt-2"
                >
                  <div className="bg-white dark:bg-neutral-950 backdrop-blur-sm rounded-2xl overflow-hidden border border-black/[0.2] dark:border-white/[0.2] shadow-xl">
                    <div className="w-max h-full p-4 min-w-[300px]">
                      {'dropdown' in item && item.dropdown ? (
                        <div className="flex flex-col gap-2">
                          {item.dropdown.map((dropdownItem, j) => (
                            <Link
                              key={j}
                              href={dropdownItem.href}
                              className="text-neutral-700 dark:text-neutral-200 hover:text-black dark:hover:text-white no-underline px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                              {dropdownItem.title}
                            </Link>
                          ))}
                        </div>
                      ) : 'dynamicDropdown' in item && item.dynamicDropdown ? (
                        <div className="flex flex-col gap-3 max-w-[400px]">
                          {item.dynamicDropdown.map((post, j) => {
                            const heroImage = typeof post.heroImage === 'object' ? post.heroImage : null
                            const imageUrl = heroImage?.url || ''

                            return (
                              <Link
                                key={j}
                                href={`/posts/${post.slug}`}
                                className="flex gap-3 no-underline hover:bg-gray-50 dark:hover:bg-neutral-900 p-2 rounded-lg transition-colors"
                              >
                                {imageUrl && (
                                  <div className="relative w-[120px] h-[60px] shrink-0 rounded-md overflow-hidden">
                                    <Image
                                      src={imageUrl}
                                      alt={post.title || ''}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                )}
                                <div className="flex-1 min-w-0 max-w-[240px]">
                                  <h4 className="text-sm font-bold mb-1 text-black dark:text-white truncate">
                                    {post.title}
                                  </h4>
                                  <p className="text-neutral-700 text-xs dark:text-neutral-300 line-clamp-2">
                                    {typeof post.meta === 'object' && post.meta?.description || 'Read more...'}
                                  </p>
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        <div className="relative">
          <Link href="/search" className="flex items-center px-2 lg:px-4 py-2">
            <span className="sr-only">Search</span>
            <SearchIcon className="w-4 lg:w-5 text-neutral-600 dark:text-neutral-300" />
          </Link>
        </div>
      </nav>

      {/* Mobile Hamburger */}
      <div className="lg:hidden">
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
            className="absolute top-full left-0 right-0 mt-2 mx-4 bg-white dark:bg-neutral-950 rounded-2xl shadow-lg border border-neutral-200 dark:border-neutral-800 lg:hidden"
          >
            <nav className="flex flex-col p-4">
              {menuItems.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="py-3 px-2 text-neutral-600 dark:text-neutral-300 no-underline text-lg block border-b border-neutral-200 dark:border-neutral-800 last:border-0"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.title}
                </Link>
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
