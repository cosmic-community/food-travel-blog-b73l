export default function AuthorsLoading() {
  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="animate-pulse space-y-8">
        <div className="h-8 w-64 bg-cream-dark rounded mx-auto" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center space-y-4 p-8 bg-white rounded-2xl border border-cream-dark">
              <div className="w-24 h-24 rounded-full bg-cream-dark" />
              <div className="h-5 w-32 bg-cream-dark rounded" />
              <div className="h-4 w-full bg-cream-dark rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}