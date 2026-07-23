// app/posts/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import CategoryBadge from '@/components/CategoryBadge'
import AuthorByline from '@/components/AuthorByline'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const imageUrl = post.metadata?.featured_image?.imgix_url

  return {
    title: post.title,
    description: excerpt || `Read ${post.title} on The Wandering Fork`,
    openGraph: {
      title: post.title,
      description: excerpt || undefined,
      images: imageUrl ? [`${imageUrl}?w=1200&h=630&fit=crop&auto=format,compress`] : undefined,
    },
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const imageUrl = post.metadata?.featured_image?.imgix_url
  const author = post.metadata?.author
  const category = post.metadata?.category
  const content = post.metadata?.content || ''

  return (
    <article>
      {imageUrl && (
        <div className="w-full aspect-[16/7] bg-cream-dark overflow-hidden">
          <img
            src={`${imageUrl}?w=2000&h=900&fit=crop&auto=format,compress`}
            alt={post.title}
            width={1000}
            height={450}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {category && (
          <div className="mb-4">
            <CategoryBadge category={category} />
          </div>
        )}

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink leading-tight mb-8">
          {post.title}
        </h1>

        {author && (
          <div className="mb-10 pb-10 border-b border-cream-dark">
            <AuthorByline author={author} size="lg" />
          </div>
        )}

        {content && (
          <div
            className="prose-food"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}
      </div>
    </article>
  )
}