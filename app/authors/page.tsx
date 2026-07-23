import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllAuthors, getMetafieldValue } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Authors',
  description: 'Meet the writers behind The Wandering Fork.',
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="mb-10 sm:mb-14 text-center">
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">Authors</h1>
        <p className="mt-3 text-ink/60 max-w-xl mx-auto">
          The storytellers, cooks, and travelers behind our features.
        </p>
      </div>

      {authors.length === 0 ? (
        <p className="text-center text-ink/50 py-20">No authors yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {authors.map((author) => {
            const photoUrl = author.metadata?.photo?.imgix_url
            const bio = getMetafieldValue(author.metadata?.bio)
            const location = getMetafieldValue(author.metadata?.location)

            return (
              <Link
                key={author.id}
                href={`/authors/${author.slug}`}
                className="group flex flex-col items-center text-center bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-shadow border border-cream-dark"
              >
                {photoUrl ? (
                  <img
                    src={`${photoUrl}?w=240&h=240&fit=crop&auto=format,compress`}
                    alt={author.title}
                    width={96}
                    height={96}
                    className="rounded-full object-cover w-24 h-24 mb-4"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-terracotta/20 flex items-center justify-center text-terracotta text-2xl font-serif font-bold mb-4">
                    {author.title.charAt(0)}
                  </div>
                )}
                <h2 className="font-serif text-xl font-bold text-ink group-hover:text-terracotta transition-colors">
                  {author.title}
                </h2>
                {location && <p className="text-xs text-ink/50 mt-1">{location}</p>}
                {bio && <p className="mt-3 text-sm text-ink/70 line-clamp-3">{bio}</p>}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}