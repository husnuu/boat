import Link from 'next/link'
import Image from 'next/image'
import { Menu } from 'lucide-react'
import { client } from '../../lib/sanity'
import { siteSettingsQuery } from '../../lib/queries'
import { urlFor } from '../../lib/sanity'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'
import HeaderClient from './HeaderClient'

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

async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const settings = await client.fetch<SiteSettings | null>(siteSettingsQuery)
    return settings
  } catch (error) {
    console.error('Error fetching site settings:', error)
    return null
  }
}

export default async function Header() {
  const settings = await getSiteSettings()

  if (!settings) {
    return null
  }

  return <HeaderClient settings={settings} />
}

