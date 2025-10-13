import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { Logo } from '@/components/Logo/Logo'
import { Twitter, Facebook, Instagram, Github } from 'lucide-react'

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []

  // Hardcoded footer sections
  const footerSections = [
    {
      title: 'Tjenester',
      links: [
        { label: 'Webutvikling', href: '/tjenester/webutvikling' },
        { label: 'Design', href: '/tjenester/design' },
        { label: 'Konsultering', href: '/tjenester/konsultering' },
      ],
    },
    {
      title: 'Selskap',
      links: [
        { label: 'Om oss', href: '/om-oss' },
        { label: 'Referanser', href: '/referanser' },
        { label: 'Kontakt', href: '/kontakt' },
      ],
    },
    {
      title: 'Ressurser',
      links: [
        { label: 'Artikler', href: '/posts' },
        { label: 'Prosjekter', href: '/projects' },
        { label: 'Hjelp', href: '/hjelp' },
      ],
    },
    {
      title: 'Juridisk',
      links: [
        { label: 'Personvern', href: '/privacy' },
        { label: 'Vilkår', href: '/terms' },
        { label: 'Cookies', href: '/cookies' },
      ],
    },
  ]

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Github, href: 'https://github.com', label: 'Github' },
  ]

  return (
    <footer className="mt-auto bg-background dark:bg-neutral-950 border-t border-border">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-10 2xl:px-10">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-4">
                <Logo />
              </Link>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <Link
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Footer Links Sections */}
            {footerSections.map((section, i) => (
              <div key={i} className="lg:col-span-1">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <Link
                        href={link.href}
                        className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © Copyright 2025, All Rights Reserved by Nett-Stillas
            </p>
            <div className="flex items-center gap-4">
              <ThemeSelector />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
