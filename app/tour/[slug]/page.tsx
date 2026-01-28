import { notFound } from "next/navigation";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { client } from "../../lib/sanity";
import { tourBySlugQuery } from "../../lib/queries";
import { urlFor } from "../../lib/sanity";

interface TourVideo {
  enabled: boolean;
  type?: "youtube" | "vimeo" | "upload";
  youtubeUrl?: string;
  vimeoUrl?: string;
  fileUrl?: string;
  caption?: string;
  poster?: {
    asset?: {
      _ref?: string;
      _type?: string;
    };
    url?: string;
    metadata?: {
      lqip?: string;
      dimensions?: {
        width: number;
        height: number;
      };
    };
  };
}

interface GalleryImage {
  asset?: {
    _ref?: string;
    _type?: string;
  };
  url?: string;
  metadata?: {
    lqip?: string;
    dimensions?: {
      width: number;
      height: number;
    };
  };
}

interface QuickFacts {
  durationText?: string;
  availabilityText?: string;
  meetingLocation?: string;
  language?: string;
  groupType?: string;
  maxCapacity?: number;
}

interface Highlight {
  icon?: string;
  title: string;
  description?: string;
}

interface TourDetail {
  label: string;
  value: string;
  icon?: string;
}

interface ItineraryItem {
  time?: string;
  title: string;
  description?: string;
  image?: GalleryImage;
}

interface FAQ {
  question: string;
  answer: string;
}

interface Host {
  name: string;
  title?: string;
  photo?: GalleryImage;
  note?: string;
}

interface WhyYouWillLove {
  title?: string;
  text?: string;
}

interface PriceByAge {
  ageKey: string;
  ageLabel: string;
  minAge?: number;
  maxAge?: number;
  price: number;
}

interface TicketClass {
  key: string;
  label: string;
  description?: string;
  badge?: string;
  pricesByAge?: PriceByAge[];
}

interface SeasonRule {
  name: string;
  start: string;
  end: string;
  multiplier: number;
}

interface Deposit {
  enabled: boolean;
  type?: "percentage" | "fixed";
  value?: number;
}

interface Extra {
  title: string;
  description?: string;
  price: number;
  priceType?: "perPerson" | "total";
  icon?: string;
}

interface BookingCard {
  fromText?: string;
  ctaText?: string;
  urgencyText?: string;
  trustBadges?: string[];
}

interface Tour {
  title: string;
  slug: string;
  shortDescription?: string;
  description: any; // Portable Text array
  mainImage?: GalleryImage;
  gallery?: GalleryImage[];
  tourVideo?: TourVideo;
  rating?: number;
  reviewCount?: number;
  ratingLabel?: string;
  reviewsUrl?: string;
  quickFacts?: QuickFacts;
  highlights?: Highlight[];
  tourDetails?: TourDetail[];
  itinerary?: ItineraryItem[];
  included?: string[];
  notIncluded?: string[];
  faqs?: FAQ[];
  host?: Host;
  whyYouWillLove?: WhyYouWillLove;
  ticketClasses?: TicketClass[];
  seasonRules?: SeasonRule[];
  deposit?: Deposit;
  extras?: Extra[];
  bookingCard?: BookingCard;
}

async function getTour(slug: string): Promise<Tour | null> {
  const tour = await client.fetch<Tour | null>(tourBySlugQuery, { slug });
  return tour;
}

function getVideoEmbedUrl(video: TourVideo): string | null {
  if (!video.enabled || !video.type) return null;

  if (video.type === "youtube" && video.youtubeUrl) {
    const youtubeId = video.youtubeUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1];
    return youtubeId ? `https://www.youtube.com/embed/${youtubeId}` : null;
  }

  if (video.type === "vimeo" && video.vimeoUrl) {
    const vimeoId = video.vimeoUrl.match(/(?:vimeo\.com\/)(\d+)/)?.[1];
    return vimeoId ? `https://player.vimeo.com/video/${vimeoId}` : null;
  }

  return null;
}

export default async function TourPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = await getTour(slug);

  if (!tour) {
    notFound();
  }

  const videoEmbedUrl = tour.tourVideo ? getVideoEmbedUrl(tour.tourVideo) : null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Header with Rating */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold mb-2 text-black dark:text-zinc-50">
            {tour.title}
          </h1>
          {tour.rating && (
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-black dark:text-zinc-50">
                {tour.rating}
              </span>
              <span className="text-yellow-500">⭐</span>
              {tour.reviewCount && (
                <span className="text-zinc-600 dark:text-zinc-400">
                  ({tour.reviewCount} {tour.reviewCount === 1 ? "yorum" : "yorum"})
                </span>
              )}
              {tour.ratingLabel && (
                <span className="text-zinc-600 dark:text-zinc-400">
                  • {tour.ratingLabel}
                </span>
              )}
              {tour.reviewsUrl && (
                <a
                  href={tour.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline ml-2"
                >
                  Tümünü Gör
                </a>
              )}
            </div>
          )}
        </div>

        {/* Quick Facts */}
        {tour.quickFacts && (
          <div className="mb-8 p-4 bg-white dark:bg-zinc-900 rounded-lg shadow-md">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {tour.quickFacts.durationText && (
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Süre</p>
                  <p className="font-semibold text-black dark:text-zinc-50">
                    {tour.quickFacts.durationText}
                  </p>
                </div>
              )}
              {tour.quickFacts.availabilityText && (
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Uygunluk</p>
                  <p className="font-semibold text-black dark:text-zinc-50">
                    {tour.quickFacts.availabilityText}
                  </p>
                </div>
              )}
              {tour.quickFacts.meetingLocation && (
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Buluşma</p>
                  <p className="font-semibold text-black dark:text-zinc-50">
                    {tour.quickFacts.meetingLocation}
                  </p>
                </div>
              )}
              {tour.quickFacts.language && (
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Dil</p>
                  <p className="font-semibold text-black dark:text-zinc-50">
                    {tour.quickFacts.language}
                  </p>
                </div>
              )}
              {tour.quickFacts.groupType && (
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Grup Tipi</p>
                  <p className="font-semibold text-black dark:text-zinc-50">
                    {tour.quickFacts.groupType}
                  </p>
                </div>
              )}
              {tour.quickFacts.maxCapacity && (
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Kapasite</p>
                  <p className="font-semibold text-black dark:text-zinc-50">
                    {tour.quickFacts.maxCapacity} kişi
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Main Image */}
        {tour.mainImage?.asset && tour.mainImage.url && (
          <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
            <Image
              src={urlFor(tour.mainImage.asset).width(1200).height(600).url()}
              alt={tour.title}
              fill
              className="object-cover"
              placeholder={tour.mainImage.metadata?.lqip ? "blur" : "empty"}
              blurDataURL={tour.mainImage.metadata?.lqip}
            />
          </div>
        )}

        {/* Description */}
        <div className="prose prose-lg dark:prose-invert mb-8 text-zinc-700 dark:text-zinc-300">
          {tour.description && <PortableText value={tour.description} />}
        </div>

        {/* Highlights */}
        {tour.highlights && tour.highlights.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
              Öne Çıkanlar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tour.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6"
                >
                  {highlight.icon && (
                    <div className="text-2xl mb-2">{highlight.icon}</div>
                  )}
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-zinc-50">
                    {highlight.title}
                  </h3>
                  {highlight.description && (
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {highlight.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Video Section */}
        {tour.tourVideo?.enabled && (
          <div className="mb-8">
            {videoEmbedUrl && tour.tourVideo.type !== "upload" ? (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-zinc-900">
                {tour.tourVideo.type === "youtube" && (
                  <iframe
                    src={videoEmbedUrl}
                    title={tour.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                )}
                {tour.tourVideo.type === "vimeo" && (
                  <iframe
                    src={videoEmbedUrl}
                    title={tour.title}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                )}
              </div>
            ) : tour.tourVideo.type === "upload" && tour.tourVideo.fileUrl ? (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-zinc-900">
                <video
                  controls
                  poster={
                    tour.tourVideo.poster?.asset
                      ? urlFor(tour.tourVideo.poster.asset)
                          .width(1280)
                          .height(720)
                          .url()
                      : tour.tourVideo.poster?.url
                      ? tour.tourVideo.poster.url
                      : undefined
                  }
                  className="w-full h-full object-contain"
                >
                  <source src={tour.tourVideo.fileUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ) : null}
            {tour.tourVideo.caption && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 text-center">
                {tour.tourVideo.caption}
              </p>
            )}
          </div>
        )}

        {/* Tour Details */}
        {tour.tourDetails && tour.tourDetails.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
              Tur Detayları
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tour.tourDetails.map((detail, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-4"
                >
                  <div className="flex items-start gap-3">
                    {detail.icon && (
                      <span className="text-xl">{detail.icon}</span>
                    )}
                    <div>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {detail.label}
                      </p>
                      <p className="font-semibold text-black dark:text-zinc-50">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Itinerary */}
        {tour.itinerary && tour.itinerary.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
              Tur Programı
            </h2>
            <div className="space-y-6">
              {tour.itinerary.map((item, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6"
                >
                  <div className="flex gap-4">
                    {item.image?.asset && item.image.url && (
                      <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                        <Image
                          src={urlFor(item.image.asset).width(300).height(300).url()}
                          alt={item.title}
                          fill
                          className="object-cover"
                          placeholder={item.image.metadata?.lqip ? "blur" : "empty"}
                          blurDataURL={item.image.metadata?.lqip}
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      {item.time && (
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
                          {item.time}
                        </p>
                      )}
                      <h3 className="text-lg font-semibold mb-2 text-black dark:text-zinc-50">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="text-zinc-600 dark:text-zinc-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Included / Not Included */}
        {(tour.included && tour.included.length > 0) ||
        (tour.notIncluded && tour.notIncluded.length > 0) ? (
          <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {tour.included && tour.included.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
                  Dahil Olanlar
                </h2>
                <ul className="space-y-2">
                  {tour.included.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {tour.notIncluded && tour.notIncluded.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
                  Dahil Olmayanlar
                </h2>
                <ul className="space-y-2">
                  {tour.notIncluded.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="text-red-600 dark:text-red-400 mt-1">✗</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : null}

        {/* Why You Will Love */}
        {tour.whyYouWillLove && (
          <div className="mb-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
            {tour.whyYouWillLove.title && (
              <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
                {tour.whyYouWillLove.title}
              </h2>
            )}
            {tour.whyYouWillLove.text && (
              <p className="text-zinc-700 dark:text-zinc-300">
                {tour.whyYouWillLove.text}
              </p>
            )}
          </div>
        )}

        {/* Ticket Classes */}
        {tour.ticketClasses && tour.ticketClasses.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
              Bilet Sınıfları
            </h2>
            <div className="space-y-6">
              {tour.ticketClasses.map((ticketClass, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-black dark:text-zinc-50">
                        {ticketClass.label}
                      </h3>
                      {ticketClass.badge && (
                        <span className="inline-block mt-2 px-3 py-1 bg-yellow-500 text-white text-sm rounded-full">
                          {ticketClass.badge}
                        </span>
                      )}
                    </div>
                  </div>
                  {ticketClass.description && (
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      {ticketClass.description}
                    </p>
                  )}
                  {ticketClass.pricesByAge && ticketClass.pricesByAge.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {ticketClass.pricesByAge.map((price, priceIndex) => (
                        <div
                          key={priceIndex}
                          className="border border-zinc-200 dark:border-zinc-700 rounded-lg p-4"
                        >
                          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
                            {price.ageLabel}
                          </p>
                          {(price.minAge !== undefined || price.maxAge !== undefined) && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-500 mb-2">
                              {price.minAge !== undefined && price.maxAge !== undefined
                                ? `${price.minAge}-${price.maxAge} yaş`
                                : price.minAge !== undefined
                                ? `${price.minAge}+ yaş`
                                : `${price.maxAge} yaş altı`}
                            </p>
                          )}
                          <p className="text-xl font-bold text-black dark:text-zinc-50">
                            {price.price} ₺
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Extras */}
        {tour.extras && tour.extras.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
              Ekstra Hizmetler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tour.extras.map((extra, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {extra.icon && (
                        <span className="text-2xl mb-2 block">{extra.icon}</span>
                      )}
                      <h3 className="text-lg font-semibold mb-2 text-black dark:text-zinc-50">
                        {extra.title}
                      </h3>
                      {extra.description && (
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
                          {extra.description}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-black dark:text-zinc-50">
                        {extra.price} ₺
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-500">
                        {extra.priceType === "perPerson" ? "Kişi başı" : "Toplam"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Host */}
        {tour.host && (
          <div className="mb-8 bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
              Kaptan / Host
            </h2>
            <div className="flex gap-4">
              {tour.host.photo?.asset && tour.host.photo.url && (
                <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={urlFor(tour.host.photo.asset).width(200).height(200).url()}
                    alt={tour.host.name}
                    fill
                    className="object-cover"
                    placeholder={tour.host.photo.metadata?.lqip ? "blur" : "empty"}
                    blurDataURL={tour.host.photo.metadata?.lqip}
                  />
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-black dark:text-zinc-50">
                  {tour.host.name}
                </h3>
                {tour.host.title && (
                  <p className="text-zinc-600 dark:text-zinc-400 mb-2">
                    {tour.host.title}
                  </p>
                )}
                {tour.host.note && (
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {tour.host.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* FAQs */}
        {tour.faqs && tour.faqs.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
              Sık Sorulan Sorular
            </h2>
            <div className="space-y-4">
              {tour.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6"
                >
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-zinc-50">
                    {faq.question}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery Section */}
        {tour.gallery && tour.gallery.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
              Galeri
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tour.gallery.map((image, index) => (
                <div
                  key={index}
                  className="relative w-full h-64 rounded-lg overflow-hidden"
                >
                  {image.asset && image.url && (
                    <Image
                      src={urlFor(image.asset).width(800).height(600).url()}
                      alt={`${tour.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                      placeholder={image.metadata?.lqip ? "blur" : "empty"}
                      blurDataURL={image.metadata?.lqip}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
