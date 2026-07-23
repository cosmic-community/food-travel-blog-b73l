// app/categories/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    return { title: 'Category Not Found' }
  }

  const description = getMetafieldValue(category.metadata?.description)

  return {
    title: category.title,
    description: description || `Posts in ${category.title} on The Wandering Fork`,
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)
  const imageUrl = category.metadata?.cover_image?.imgix_url
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div>
      <div className="relative">
        {imageUrl ? (
          <div className="w-full aspect-[16/6] bg-cream-dark overflow-hidden">
            <img
              src={`${imageUrl}?w=2000&h=750&fit=crop&auto=format,compress`}
              alt={category.title}
              width={1000}
              height={375}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/40" />
          </div>
        ) : (
          <div className="w-full aspect-[16/6] bg-gradient-to-br from-olive to-olive-dark" />
        )}
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white drop-shadow-lg">
              {category.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {description && (
          <p className="max-w-2xl mx-auto text-center text-ink/70 text-base sm:text-lg mb-12">
            {description}
          </p>
        )}

        {posts.length === 0 ? (
          <p className="text-center text-ink/50 py-20">No posts in this category yet.</p>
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