import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-cream-dark">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="font-serif text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            The Wandering Fork
          </Link>
          <nav className="flex items-center gap-6 sm:gap-8">
            <Link
              href="/"
              className="text-sm sm:text-base font-medium text-ink/80 hover:text-terracotta transition-colors"
            >
              Home
            </Link>
            <Link
              href="/categories"
              className="text-sm sm:text-base font-medium text-ink/80 hover:text-terracotta transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/authors"
              className="text-sm sm:text-base font-medium text-ink/80 hover:text-terracotta transition-colors"
            >
              Authors
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}