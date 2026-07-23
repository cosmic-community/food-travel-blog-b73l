import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Category } from '@/types'

export default function CategoryBadge({ category }: { category: Category }) {
  if (!category) return null

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="inline-flex items-center rounded-full bg-olive/10 px-3 py-1 text-xs font-semibold text-olive-dark uppercase tracking-wide hover:bg-olive/20 transition-colors"
    >
      {getMetafieldValue(category.title)}
    </Link>
  )
}