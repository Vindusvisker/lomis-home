'use client'
import Link from 'next/link'
import React from 'react'
import { usePathname } from 'next/navigation'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { Logo } from '@/components/Logo/Logo'
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa'
import Marquee from '@/components/ui/marquee'

export function Footer() {
  const pathname = usePathname()

  // Check if we're on help or contact pages
  const isHelpPage = pathname?.startsWith('/help')
  const isServicePage = pathname?.startsWith('/service')
  const isContactPage = pathname === '/contact'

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
        { label: 'Nettdesign', href: '/services/webdesign' },
        { label: 'Drift og Vedlikehold', href: '/services/maintenance' },
        { label: 'Tilleggstjenester', href: '/services/add-ons' },
        { label: 'Vil du bli reseller?', href: '/services/reseller' },
      ],
    },
    {
      title: 'Selskap',
      links: [
        { label: 'Om oss', href: '/#about' },
        { label: 'Referanser', href: '/references' },
        { label: 'Kontakt', href: '/contact' },
      ],
    },
    {
      title: 'Ressurser',
      links: [
        { label: 'Artikler', href: '/posts' },
        { label: 'Prosjekter', href: '/projects' },
        { label: 'Hjelp', href: '/help' },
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
    { icon: FaTwitter, href: 'http://x.com/mr_makermotion', label: 'Twitter' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/company/ruud-digital-solutions/', label: 'LinkedIn' },
    { icon: FaGithub, href: 'https://github.com/Vindusvisker', label: 'Github' },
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
                        className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl border-2 border-border object-cover"
                        src="https://media.licdn.com/dms/image/v2/D4D03AQEdzHFPcMCV9w/profile-displayphoto-crop_800_800/B4DZgaGEazG8AI-/0/1752784456328?e=1762992000&v=beta&t=axdyXzLYM5vH3x7lj_w1siniFJi0_W8pfyji59yQyqM"
                        alt="Founder"
                      />
                      <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl absolute bottom-0 -right-7 sm:bottom-0 sm:-right-8 flex items-center justify-center bg-secondary text-secondary-foreground border-2 border-border text-sm sm:text-base font-semibold shadow-lg">
                        Deg
                      </div>
                    </div>

                    {/* Content - beside avatar on mobile, separate on desktop */}
                    <div className="flex-1 lg:pl-8">
                      <h3 className="font-librecaslon text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-1 sm:mb-2 lg:mb-3">
                      Har du et prosjekt i tankene?
                      </h3>
                      <p className="text-muted-foreground text-sm sm:text-base lg:text-lg font-medium">
                       Book en uforpliktende prat med oss.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right side - Action buttons */}
                <div className="flex flex-col items-stretch gap-3 sm:gap-4 w-full lg:w-auto lg:shrink-0">
                  <a
                    href="mailto:hello@nett-stillaset.no"
                    className="flex items-center justify-center bg-secondary text-secondary-foreground border shadow-none h-14 sm:h-16 lg:h-20 rounded-2xl px-6 sm:px-8 lg:px-10 text-base sm:text-lg font-medium hover:bg-secondary/80 transition-colors"
                  >
                    Send oss en e-post
                  </a>
                  <a
                    href="/contact"
                    target="_blank"
                    className="flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 h-14 sm:h-16 lg:h-20 rounded-2xl px-6 sm:px-8 lg:px-11 gap-2 sm:gap-3 text-base sm:text-lg font-medium transition-colors"
                    rel="noreferrer"
                  >
                    Book en gratis prat
                    <span className="relative flex size-4">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground/50 opacity-75"></span>
                      <span className="relative inline-flex size-4 rounded-full bg-primary-foreground"></span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <span className="text-muted-foreground sm:w-[94%] w-[85%] mx-auto flex gap-1 sm:text-sm text-xs items-center font-medium border border-border px-4 bg-card py-2 rounded-b-xl mt-2">
            Vi tror på folk, ikke skjemaer. Derfor kan du bare sende en mail eller booke en prat direkte.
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
              Enkelt. Forutsigbart. Alt inkludert. Nett-Stillaset er din partner på nett. Fra oppsett til drift og support.              </p>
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
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <p>© Copyright 2025, All Rights Reserved by Nett-Stillas</p>
              <span className="hidden sm:inline">•</span>
              <p className="text-xs">
                Drevet av <span className="font-semibold">Ruud Digital Solutions</span> | Straume, Norge | Org.nr: 932 375 311
              </p>
            </div>
            {!isHelpPage && !isContactPage && !isServicePage && (
              <div className="flex items-center gap-4">
                <ThemeSelector />
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
