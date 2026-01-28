import Link from 'next/link'
import Image from 'next/image'
import { client } from '../../lib/sanity'
import { siteSettingsQuery } from '../../lib/queries'
import { urlFor } from '../../lib/sanity'
import IconBox from '../ui/IconBox'
import {
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  Music,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react'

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
  footerNav?: Array<{ label: string; href: string }>
  legalNav?: Array<{ label: string; href: string }>
  contactInfo?: {
    phone?: string
    whatsapp?: string
    email?: string
    address?: string
  }
  socialLinks?: Array<{ platform: string; href: string }>
}

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram,
  YouTube: Youtube,
  Facebook,
  X: Twitter,
  TikTok: Music,
}

async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const settings = await client.fetch<SiteSettings | null>(siteSettingsQuery)
    return settings
  } catch (error) {
    console.error('Error fetching site settings:', error)
    return null
  }
}

export default async function Footer() {
  const settings = await getSiteSettings()

  if (!settings) {
    return null
  }

  const logoUrl =
    settings.logo?.asset && settings.logo.asset.url
      ? urlFor(settings.logo.asset).width(120).height(40).url()
      : null

  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Brand */}
          <div className="space-y-4">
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
                <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {settings.siteName}
                </span>
              )}
            </Link>
            {settings.tagline && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {settings.tagline}
              </p>
            )}
          </div>

          {/* Column 2: Menu */}
          {settings.footerNav && settings.footerNav.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Menü
              </h3>
              <ul className="space-y-3">
                {settings.footerNav.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Column 3: Legal */}
          {settings.legalNav && settings.legalNav.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Kurumsal
              </h3>
              <ul className="space-y-3">
                {settings.legalNav.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Column 4: Contact */}
          {settings.contactInfo && (
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                İletişim
              </h3>
              <ul className="space-y-3">
                {settings.contactInfo.phone && (
                  <li className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <Phone className="w-4 h-4" />
                    <a
                      href={`tel:${settings.contactInfo.phone}`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {settings.contactInfo.phone}
                    </a>
                  </li>
                )}
                {settings.contactInfo.whatsapp && (
                  <li className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <MessageCircle className="w-4 h-4" />
                    <a
                      href={`https://wa.me/${settings.contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      WhatsApp
                    </a>
                  </li>
                )}
                {settings.contactInfo.email && (
                  <li className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <Mail className="w-4 h-4" />
                    <a
                      href={`mailto:${settings.contactInfo.email}`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {settings.contactInfo.email}
                    </a>
                  </li>
                )}
                {settings.contactInfo.address && (
                  <li className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{settings.contactInfo.address}</span>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Social Icons Row */}
        {settings.socialLinks && settings.socialLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 pt-8 border-t border-zinc-200 dark:border-zinc-800 mb-8">
            {settings.socialLinks.map((social, index) => {
              const IconComponent = socialIcons[social.platform]
              if (!IconComponent) return null
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  aria-label={social.platform}
                >
                  <IconBox className="group-hover:scale-110 transition-transform">
                    <IconComponent className="w-5 h-5 text-zinc-700 dark:text-zinc-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  </IconBox>
                </a>
              )
            })}
          </div>
        )}

        {/* Copyright */}
        <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-500">
            © {currentYear} {settings.siteName || 'Site'}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  )
}

