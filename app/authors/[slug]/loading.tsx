// app/authors/[slug]/loading.tsx
export default function AuthorLoading() {
  return (
    <div>
      <div className="bg-white border-b border-cream-dark">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col sm:flex-row items-center gap-8 animate-pulse">
          <div className="w-40 h-40 rounded-full bg-cream-dark flex-shrink-0" />
          <div className="space-y-3 w-full">
            <div className="h-8 w-48 bg-cream-dark rounded mx-auto sm:mx-0" />
            <div className="h-4 w-32 bg-cream-dark rounded mx-auto sm:mx-0" />
            <div className="h-4 w-full bg-cream-dark rounded" />
          </div>
        </div>
      </div>
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-pulse">
        <div className="h-8 w-64 bg-cream-dark rounded mx-auto mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] bg-cream-dark rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  )
}