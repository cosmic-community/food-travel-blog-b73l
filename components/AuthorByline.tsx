import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Author } from '@/types'

interface AuthorBylineProps {
  author: Author
  size?: 'sm' | 'lg'
}

export default function AuthorByline({ author, size = 'sm' }: AuthorBylineProps) {
  if (!author) return null

  const photoUrl = author.metadata?.photo?.imgix_url
  const location = getMetafieldValue(author.metadata?.location)
  const dimension = size === 'lg' ? 64 : 40

  return (
    <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
      {photoUrl ? (
        <img
          src={`${photoUrl}?w=${dimension * 2}&h=${dimension * 2}&fit=crop&auto=format,compress`}
          alt={author.title}
          width={dimension}
          height={dimension}
          className="rounded-full object-cover flex-shrink-0"
          style={{ width: dimension, height: dimension }}
        />
      ) : (
        <div
          className="rounded-full bg-terracotta/20 flex items-center justify-center text-terracotta font-serif font-bold flex-shrink-0"
          style={{ width: dimension, height: dimension }}
        >
          {author.title.charAt(0)}
        </div>
      )}
      <div className="min-w-0">
        <p className={`font-semibold text-ink group-hover:text-terracotta transition-colors ${size === 'lg' ? 'text-lg' : 'text-sm'}`}>
          {author.title}
        </p>
        {location && (
          <p className="text-xs text-ink/50 truncate">{location}</p>
        )}
      </div>
    </Link>
  )
}