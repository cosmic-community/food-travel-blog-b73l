import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllCategories, getMetafieldValue } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse all food and travel categories on The Wandering Fork.',
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="mb-10 sm:mb-14 text-center">
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">Categories</h1>
        <p className="mt-3 text-ink/60 max-w-xl mx-auto">
          Explore stories organized by cuisine, region, and travel style.
        </p>
      </div>

      {categories.length === 0 ? (
        <p className="text-center text-ink/50 py-20">No categories yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((category) => {
            const imageUrl = category.metadata?.cover_image?.imgix_url
            const description = getMetafieldValue(category.metadata?.description)

            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-cream-dark block"
              >
                {imageUrl ? (
                  <img
                    src={`${imageUrl}?w=800&h=600&fit=crop&auto=format,compress`}
                    alt={category.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl bg-olive/10">
                    🗂️
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    {category.title}
                  </h2>
                  {description && (
                    <p className="mt-1 text-sm text-white/80 line-clamp-3">{description}</p>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}