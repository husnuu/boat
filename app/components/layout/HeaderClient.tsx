'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu } from 'lucide-react'
import { urlFor } from '../../lib/sanity'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'

interface SiteSettings {
  siteName?: string
  tagline?: string
  logo?: {
    asset?: {
      _id?: string
      _type?: string
      url?: string
      metadata?: {
        lqip?: string
        dimensions?: {
          width: number
          height: number
        }
      }
    }
  }
  headerNav?: Array<{ label: string; href: string }>
  cta?: { text?: string; href?: string }
  languages?: string[]
  footerNav?: Array<{ label: string; href: string }>
  legalNav?: Array<{ label: string; href: string }>
  socialLinks?: Array<{ platform: string; href: string }>
}

interface HeaderClientProps {
  settings: SiteSettings
}

export default function HeaderClient({ settings }: HeaderClientProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const logoUrl =
    settings.logo?.asset && settings.logo.asset.url
      ? urlFor(settings.logo.asset).width(120).height(40).url()
      : null

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 dark:border-zinc-800/50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo & Site Name */}
            <Link href="/" className="flex items-center gap-3 group">
              {logoUrl && (
                <div className="relative h-10 w-10 flex-shrink-0">
                  <Image
                    src={logoUrl}
                    alt={settings.siteName || 'Logo'}
                    fill
                    className="object-contain"
                    placeholder={
                      settings.logo?.asset?.metadata?.lqip ? 'blur' : 'empty'
                    }
                    blurDataURL={settings.logo?.asset?.metadata?.lqip}
                  />
                </div>
              )}
              {settings.siteName && (
                <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {settings.siteName}
                </span>
              )}
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {settings.headerNav?.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            {/* Right Side: Language + CTA */}
            <div className="hidden md:flex items-center gap-4">
              {/* Language Switch */}
              {settings.languages && settings.languages.length > 0 && (
                <div className="flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 p-1">
                  {settings.languages.map((lang, index) => (
                    <button
                      key={index}
                      className="px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors"
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}

              {/* CTA Button */}
              {settings.cta?.text && settings.cta?.href && (
                <Button href={settings.cta.href} variant="primary">
                  {settings.cta.text}
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Menüyü Aç"
            >
              <Menu className="w-6 h-6 text-zinc-700 dark:text-zinc-300" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navItems={settings.headerNav}
        legalNav={settings.legalNav}
        socialLinks={settings.socialLinks}
        cta={settings.cta}
      />
    </>
  )
}

