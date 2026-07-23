// app/categories/[slug]/loading.tsx
export default function CategoryLoading() {
  return (
    <div>
      <div className="w-full aspect-[16/6] bg-cream-dark animate-pulse" />
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-pulse space-y-8">
        <div className="h-4 w-2/3 mx-auto bg-cream-dark rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] bg-cream-dark rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  )
}