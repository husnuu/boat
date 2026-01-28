export const toursListQuery = `*[_type == "tour"] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  "image": gallery[0]{
    asset
  },
  "imageUrl": gallery[0].asset->url,
  "imageMetadata": gallery[0].asset->metadata {
    lqip,
    dimensions
  }
}`;

export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteName,
  tagline,
  logo{
    asset->{
      _id,
      _type,
      url,
      metadata {
        lqip,
        dimensions
      }
    }
  },
  headerNav[]{
    label,
    href
  },
  cta{
    text,
    href
  },
  languages,
  footerNav[]{
    label,
    href
  },
  legalNav[]{
    label,
    href
  },
  contactInfo{
    phone,
    whatsapp,
    email,
    address
  },
  socialLinks[]{
    platform,
    href
  }
}`;

export const tourBySlugQuery = `*[_type == "tour" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  shortDescription,
  description,
  mainImage{
    asset,
    "url": asset->url,
    "metadata": asset->metadata {
      lqip,
      dimensions
    }
  },
  gallery[]{
    asset,
    "url": asset->url,
    "metadata": asset->metadata {
      lqip,
      dimensions
    }
  },
  tourVideo{
    enabled,
    type,
    youtubeUrl,
    vimeoUrl,
    caption,
    "fileUrl": file.asset->url,
    poster{
      asset,
      "url": asset->url,
      "metadata": asset->metadata {
        lqip,
        dimensions
      }
    }
  },
  rating,
  reviewCount,
  ratingLabel,
  reviewsUrl,
  quickFacts{
    durationText,
    availabilityText,
    meetingLocation,
    language,
    groupType,
    maxCapacity
  },
  highlights[]{
    icon,
    title,
    description
  },
  tourDetails[]{
    label,
    value,
    icon
  },
  itinerary[]{
    time,
    title,
    description,
    image{
      asset,
      "url": asset->url,
      "metadata": asset->metadata {
        lqip,
        dimensions
      }
    }
  },
  included,
  notIncluded,
  faqs[]{
    question,
    answer
  },
  host{
    name,
    title,
    photo{
      asset,
      "url": asset->url,
      "metadata": asset->metadata {
        lqip,
        dimensions
      }
    },
    note
  },
  whyYouWillLove{
    title,
    text
  },
  ticketClasses[]{
    key,
    label,
    description,
    badge,
    pricesByAge[]{
      ageKey,
      ageLabel,
      minAge,
      maxAge,
      price
    }
  },
  seasonRules[]{
    name,
    start,
    end,
    multiplier
  },
  deposit{
    enabled,
    type,
    value
  },
  extras[]{
    title,
    description,
    price,
    priceType,
    icon
  },
  bookingCard{
    fromText,
    ctaText,
    urgencyText,
    trustBadges
  }
}`;

