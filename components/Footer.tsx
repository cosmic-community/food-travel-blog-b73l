export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-cream mt-24">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-serif text-xl font-bold">The Wandering Fork</div>
          <p className="text-sm text-cream/60 text-center sm:text-right">
            Stories of food and travel from around the world.
          </p>
        </div>
        <div className="mt-8 pt-8 border-t border-cream/10 text-center text-xs text-cream/50">
          &copy; {year} The Wandering Fork. All rights reserved.
        </div>
      </div>
    </footer>
  )
}