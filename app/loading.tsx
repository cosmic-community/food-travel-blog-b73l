export default function Loading() {
  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="animate-pulse space-y-8">
        <div className="h-8 w-64 bg-cream-dark rounded mx-auto" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-[4/3] bg-cream-dark rounded-2xl" />
              <div className="h-4 w-1/3 bg-cream-dark rounded" />
              <div className="h-5 w-3/4 bg-cream-dark rounded" />
              <div className="h-4 w-full bg-cream-dark rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}