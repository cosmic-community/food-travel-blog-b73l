import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import PostCard from '@/components/PostCard'
import { getAllPosts } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'The Wandering Fork | Food Travel Blog',
  description:
    'Stories of food and travel from around the world — recipes, guides, and dispatches from the road.',
}

export default async function HomePage() {
  const posts = await getAllPosts()

  return (
    <div>
      <Hero />
      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-10 sm:mb-14 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">Latest Stories</h2>
          <p className="mt-3 text-ink/60 max-w-xl mx-auto">
            Fresh dispatches from our writers, sorted by the newest arrivals.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-center text-ink/50 py-20">
            No stories yet. Check back soon!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}