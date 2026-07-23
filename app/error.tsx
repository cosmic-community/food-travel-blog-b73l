'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h2 className="font-serif text-3xl font-bold text-ink mb-4">Something went wrong</h2>
      <p className="text-ink/60 mb-8">
        {error.message || 'An unexpected error occurred while loading this page.'}
      </p>
      <button
        onClick={() => reset()}
        className="inline-flex items-center px-6 py-3 rounded-full bg-terracotta text-white font-semibold hover:bg-terracotta-dark transition-colors"
      >
        Try again
      </button>
    </div>
  )
}