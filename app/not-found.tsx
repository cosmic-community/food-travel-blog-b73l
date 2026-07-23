import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="text-6xl mb-6">🍽️</p>
      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">Page Not Found</h2>
      <p className="text-ink/60 mb-8 max-w-md mx-auto">
        We couldn't find the page you're looking for. It may have been moved or doesn't exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-6 py-3 rounded-full bg-terracotta text-white font-semibold hover:bg-terracotta-dark transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}