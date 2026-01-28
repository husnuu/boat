'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import Link from 'next/link'
import Button from '../ui/Button'
import IconBox from '../ui/IconBox'
import {
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  Music,
} from 'lucide-react'

interface NavItem {
  label: string
  href: string
}

interface SocialLink {
  platform: string
  href: string
}

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  navItems?: NavItem[]
  legalNav?: NavItem[]
  socialLinks?: SocialLink[]
  cta?: {
    text?: string
    href?: string
  }
}

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram,
  YouTube: Youtube,
  Facebook,
  X: Twitter,
  TikTok: Music,
}

export default function MobileMenu({
  isOpen,
  onClose,
  navItems = [],
  legalNav = [],
  socialLinks = [],
  cta,
}: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-2xl transform transition-transform duration-300 ease-out">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Menü
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Menüyü Kapat"
            >
              <X className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Navigation */}
            {navItems.length > 0 && (
              <nav className="space-y-4">
                <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  Navigasyon
                </h3>
                {navItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={onClose}
                    className="block py-2 text-base font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            )}

            {/* Legal Links */}
            {legalNav.length > 0 && (
              <nav className="space-y-4">
                <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  Yasal
                </h3>
                {legalNav.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={onClose}
                    className="block py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            )}

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  Sosyal Medya
                </h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, index) => {
                    const IconComponent = socialIcons[social.platform]
                    if (!IconComponent) return null
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                        aria-label={social.platform}
                      >
                        <IconBox>
                          <IconComponent className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
                        </IconBox>
                      </a>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer with CTA */}
          {cta?.text && cta?.href && (
            <div className="p-6 border-t border-zinc-200 dark:border-zinc-800">
              <Button href={cta.href} variant="primary" className="w-full">
                {cta.text}
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

