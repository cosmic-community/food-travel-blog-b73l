import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import CategoryBadge from '@/components/CategoryBadge'
import type { Post } from '@/types'

export default function PostCard({ post }: { post: Post }) {
  if (!post) return null

  const imageUrl = post.metadata?.featured_image?.imgix_url
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const author = post.metadata?.author
  const category = post.metadata?.category

  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-cream-dark">
      <Link href={`/posts/${post.slug}`} className="block overflow-hidden aspect-[4/3] bg-cream-dark">
        {imageUrl ? (
          <img
            src={`${imageUrl}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={post.title}
            width={400}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🍽️</div>
        )}
      </Link>
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {category && (
          <div className="mb-3">
            <CategoryBadge category={category} />
          </div>
        )}
        <Link href={`/posts/${post.slug}`}>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink leading-snug group-hover:text-terracotta transition-colors">
            {post.title}
          </h2>
        </Link>
        {excerpt && (
          <p className="mt-3 text-sm sm:text-base text-ink/70 line-clamp-3">{excerpt}</p>
        )}
        {author && (
          <div className="mt-5 pt-5 border-t border-cream-dark flex items-center gap-3">
            {author.metadata?.photo?.imgix_url ? (
              <img
                src={`${author.metadata.photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={author.title}
                width={32}
                height={32}
                className="rounded-full object-cover w-8 h-8"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-terracotta/20 flex items-center justify-center text-terracotta text-xs font-serif font-bold">
                {author.title.charAt(0)}
              </div>
            )}
            <span className="text-sm font-medium text-ink/80">{author.title}</span>
          </div>
        )}
      </div>
    </article>
  )
}