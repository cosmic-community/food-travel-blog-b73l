export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-terracotta via-terracotta-dark to-ink">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,white,transparent_50%)]" />
      <div className="relative max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
        <p className="uppercase tracking-[0.3em] text-cream/80 text-xs sm:text-sm font-semibold mb-4">
          Food &amp; Travel Stories
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white leading-tight max-w-3xl mx-auto">
          Taste the World, One Plate at a Time
        </h1>
        <p className="mt-6 text-cream/90 text-base sm:text-lg max-w-xl mx-auto">
          Dispatches from kitchens, markets, and street corners across the globe —
          written by the people who found them.
        </p>
      </div>
    </section>
  )
}