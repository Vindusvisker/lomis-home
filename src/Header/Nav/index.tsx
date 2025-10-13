'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

import type { Header as HeaderType } from '@/payload-types'
import type { NavPost } from '../Component'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { SearchIcon, Menu, X } from 'lucide-react'
import Image from 'next/image'

const transition = {
  type: 'spring' as const,
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
}

// Hardcoded menu structure with dropdown support
const staticMenuItems = [
  {
    title: 'Tjenester',
    href: '/tjenester',
    dropdown: [
      { title: 'Webutvikling', href: '/tjenester/webutvikling' },
      { title: 'Design', href: '/tjenester/design' },
      { title: 'Konsultering', href: '/tjenester/konsultering' },
    ],
  },
  { title: 'Referanser', href: '/referanser' },
  {
    title: 'Hjelp',
    href: '/hjelp',
    dropdown: [
      { title: 'FAQ', href: '/hjelp/faq' },
      { title: 'Support', href: '/hjelp/support' },
      { title: 'Dokumentasjon', href: '/hjelp/dokumentasjon' },
    ],
  },
  { title: 'Om oss', href: '/om-oss' },
  { title: 'Kontakt', href: '/kontakt' },
]

interface HeaderNavProps {
  data: HeaderType
  posts: NavPost[]
  projects: NavPost[]
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ data, posts, projects }) => {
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
      <nav className="hidden md:flex gap-1 items-center" onMouseLeave={() => setActive(null)}>
        {menuItems.map((item, i) => (
          <div key={i} className="relative" onMouseEnter={() => setActive(item.title)}>
            <motion.div
              transition={{ duration: 0.3 }}
              className="cursor-pointer text-neutral-600 dark:text-neutral-300 px-4 py-2"
            >
              <Link href={item.href} className="no-underline hover:opacity-90">
                {item.title}
              </Link>
            </motion.div>
            <AnimatePresence>
              {active !== null && active === item.title && ('dropdown' in item || 'dynamicDropdown' in item) && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: 10 }}
                  transition={transition}
                  className="absolute top-[calc(100%_+_0.5rem)] left-1/2 transform -translate-x-1/2"
                >
                  <motion.div
                    transition={transition}
                    layoutId="active"
                    className="bg-white dark:bg-neutral-950 backdrop-blur-sm rounded-2xl overflow-hidden border border-black/[0.2] dark:border-white/[0.2] shadow-xl"
                  >
                    <motion.div layout className="w-max h-full p-4">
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
                        <div className="flex flex-col gap-3">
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
                                  <div className="relative w-[140px] h-[70px] shrink-0 rounded-md overflow-hidden">
                                    <Image
                                      src={imageUrl}
                                      alt={post.title || ''}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-base font-bold mb-1 text-black dark:text-white truncate">
                                    {post.title}
                                  </h4>
                                  <p className="text-neutral-700 text-sm dark:text-neutral-300 line-clamp-2">
                                    {typeof post.meta === 'object' && post.meta?.description || 'Read more...'}
                                  </p>
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      ) : null}
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        <div className="relative">
          <Link href="/search" className="flex items-center px-4 py-2">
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
              {menuItems.map((item, i) => (
                <div key={i} className="border-b border-neutral-200 dark:border-neutral-800 last:border-0">
                  <Link
                    href={item.href}
                    className="py-3 px-2 text-neutral-600 dark:text-neutral-300 no-underline text-lg block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                  {'dropdown' in item && item.dropdown && (
                    <div className="pl-4 pb-2">
                      {item.dropdown.map((dropdownItem, j) => (
                        <Link
                          key={j}
                          href={dropdownItem.href}
                          className="py-2 px-2 text-neutral-500 dark:text-neutral-400 no-underline text-sm block"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {dropdownItem.title}
                        </Link>
                      ))}
                    </div>
                  )}
                  {'dynamicDropdown' in item && item.dynamicDropdown && (
                    <div className="pl-4 pb-2">
                      {item.dynamicDropdown.map((post, j) => (
                        <Link
                          key={j}
                          href={`/posts/${post.slug}`}
                          className="py-2 px-2 text-neutral-500 dark:text-neutral-400 no-underline text-sm block"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {post.title}
                        </Link>
                      ))}
                    </div>
                  )}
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
