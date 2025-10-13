import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { Logo } from '@/components/Logo/Logo'
import { Twitter, Facebook, Instagram, Github } from 'lucide-react'
import Marquee from '@/components/ui/marquee'

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []

  const projectImages = [
    { src: "/projects/project-1.jpg", alt: "Block Reader" },
    { src: "/projects/project-2.jpg", alt: "Forest Fungi" },
    { src: "/projects/project-3.jpg", alt: "Golden Dusk" },
    { src: "/projects/project-4.jpg", alt: "Silent Peaks" },
    { src: "/projects/project-5.jpg", alt: "Emerald Woods" },
    { src: "/projects/project-6.jpg", alt: "Falling Mist" },
    { src: "/projects/project-7.jpg", alt: "Midnight Veil" },
    { src: "/projects/project-8.jpg", alt: "Azure Ridge" },
    { src: "/projects/project-9.jpg", alt: "Cloud Summit" },
  ]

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
    <footer className="mt-auto bg-background dark:bg-neutral-950">
      {/* CTA Section */}
      <div className="h-full w-full rounded-2xl my-20 text-foreground overflow-hidden relative">
        <div className="w-full mx-auto py-20 max-w-6xl px-6 sm:px-12 relative">
          <div className="w-full mx-auto py-20 relative">
            {/* Full-width marquee background behind card */}
            <div className="absolute top-[45%] -translate-y-1/2 left-1/2 -translate-x-1/2 w-screen pointer-events-none opacity-75 z-0">
              <Marquee pauseOnHover className="[--duration:40s]">
                {projectImages.map((image, idx) => (
                  <img
                    key={idx}
                    src={image.src}
                    alt={image.alt}
                    className="h-40 w-60 rounded-2xl object-cover"
                  />
                ))}
              </Marquee>
            </div>

            {/* Card on top of marquee */}
            <div className="w-full bg-card/90 backdrop-blur-md border border-border rounded-2xl lg:rounded-3xl relative z-10 scale-100 lg:scale-110">
              <div className="flex lg:flex-row flex-col lg:items-center lg:justify-between lg:gap-0 gap-6 py-8 px-6 sm:py-10 sm:px-8 lg:py-16 lg:px-14">
                <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-0 w-full">
                  {/* Left side - Avatar and You label */}
                  <div className="flex items-center gap-4 lg:gap-6">
                    <div className="relative">
                      <img
                        className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border-2 border-border object-cover"
                        src="https://www.ui-layouts.com/naymur.png"
                        alt="Founder"
                      />
                      <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-full absolute bottom-1 -right-5 sm:bottom-2 sm:-right-6 flex items-center justify-center bg-accent/20 text-primary border-2 border-primary text-sm sm:text-base font-medium">
                        You
                      </div>
                    </div>

                    {/* Content - beside avatar on mobile, separate on desktop */}
                    <div className="flex-1 lg:pl-8">
                      <h3 className="font-librecaslon text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-1 sm:mb-2 lg:mb-3">
                        Got a Project?
                      </h3>
                      <p className="text-muted-foreground text-sm sm:text-base lg:text-lg font-medium">
                        Book a free discovery call.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right side - Action buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto lg:shrink-0">
                  <a
                    href="mailto:naymur@ui-layouts.com"
                    className="flex items-center justify-center bg-secondary text-secondary-foreground border shadow-none h-14 sm:h-16 lg:h-20 rounded-full px-6 sm:px-8 lg:px-10 text-base sm:text-lg font-medium hover:bg-secondary/80 transition-colors"
                  >
                    Email us
                  </a>
                  <a
                    href="https://cal.com/ui-layouts"
                    target="_blank"
                    className="flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 h-14 sm:h-16 lg:h-20 rounded-full px-6 sm:px-8 lg:px-11 gap-2 sm:gap-3 text-base sm:text-lg font-medium transition-colors"
                    rel="noreferrer"
                  >
                    Book a free call
                    <span className="relative flex size-4">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground/50 opacity-75"></span>
                      <span className="relative inline-flex size-4 rounded-full bg-primary-foreground"></span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <span className="text-muted-foreground sm:w-[94%] w-[85%] mx-auto flex gap-1 sm:text-sm text-xs items-center font-medium border border-border px-4 bg-card py-1.5 rounded-b-xl">
              We believe in people, not forms. Book a call and lets talk directly.
              <picture className="shrink-0">
                <source
                  srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.webp"
                  type="image/webp"
                />
                <img
                  src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.gif"
                  alt="😎"
                  className="sm:w-6 w-5 sm:h-6 h-5 shrink-0"
                  width={24}
                  height={24}
                />
              </picture>
            </span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 2xl:px-10">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-16">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-6">
                <Logo />
              </Link>
              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
                Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social, i) => (
                  <Link
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 flex items-center justify-center transition-colors"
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
                <h3 className="font-semibold text-gray-900 dark:text-white mb-5 text-lg">
                  {section.title}
                </h3>
                <ul className="space-y-4">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <Link
                        href={link.href}
                        className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-base"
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
        <div className="border-t border-border py-8">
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
