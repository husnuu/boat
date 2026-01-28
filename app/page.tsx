import Link from "next/link";
import Image from "next/image";
import { client } from "./lib/sanity";
import { toursListQuery } from "./lib/queries";
import { urlFor } from "./lib/sanity";

interface Tour {
  _id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  image?: {
    asset?: {
      _ref?: string;
      _type?: string;
    };
  };
  imageUrl?: string;
  imageMetadata?: {
    lqip?: string;
    dimensions?: {
      width: number;
      height: number;
    };
  };
}

async function getTours(): Promise<Tour[]> {
  const tours = await client.fetch<Tour[]>(toursListQuery);
  return tours;
}

export default async function Home() {
  const tours = await getTours();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8 text-black dark:text-zinc-50">
          Tours
        </h1>
        {tours.length === 0 ? (
          <p className="text-zinc-600 dark:text-zinc-400">
            No tours available at the moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <Link
                key={tour._id}
                href={`/tour/${tour.slug}`}
                className="bg-white dark:bg-zinc-900 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {tour.image?.asset && tour.imageUrl && (
                  <div className="relative w-full h-48">
                    <Image
                      src={urlFor(tour.image.asset).width(600).height(400).url()}
                      alt={tour.title}
                      fill
                      className="object-cover"
                      placeholder={tour.imageMetadata?.lqip ? "blur" : "empty"}
                      blurDataURL={tour.imageMetadata?.lqip}
                    />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
                    {tour.title}
                  </h2>
                  {tour.shortDescription && (
                    <p className="text-zinc-600 dark:text-zinc-400 line-clamp-3">
                      {tour.shortDescription}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
