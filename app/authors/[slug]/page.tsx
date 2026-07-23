// app/authors/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAuthorBySlug, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    return { title: 'Author Not Found' }
  }

  const bio = getMetafieldValue(author.metadata?.bio)

  return {
    title: author.title,
    description: bio || `Posts by ${author.title} on The Wandering Fork`,
  }
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const photoUrl = author.metadata?.photo?.imgix_url
  const bio = getMetafieldValue(author.metadata?.bio)
  const location = getMetafieldValue(author.metadata?.location)

  return (
    <div>
      <div className="bg-white border-b border-cream-dark">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col sm:flex-row items-center gap-8">
          {photoUrl ? (
            <img
              src={`${photoUrl}?w=320&h=320&fit=crop&auto=format,compress`}
              alt={author.title}
              width={160}
              height={160}
              className="rounded-full object-cover w-40 h-40 flex-shrink-0"
            />
          ) : (
            <div className="w-40 h-40 rounded-full bg-terracotta/20 flex items-center justify-center text-terracotta text-4xl font-serif font-bold flex-shrink-0">
              {author.title.charAt(0)}
            </div>
          )}
          <div className="text-center sm:text-left">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">{author.title}</h1>
            {location && (
              <p className="mt-2 text-sm font-medium text-terracotta uppercase tracking-wide">
                📍 {location}
              </p>
            )}
            {bio && <p className="mt-4 text-ink/70 max-w-xl">{bio}</p>}
          </div>
        </div>
      </div>

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-8 text-center">
          Stories by {author.title}
        </h2>

        {posts.length === 0 ? (
          <p className="text-center text-ink/50 py-20">No posts by this author yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}