// app/posts/[slug]/loading.tsx
export default function PostLoading() {
  return (
    <div>
      <div className="w-full aspect-[16/7] bg-cream-dark animate-pulse" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6 animate-pulse">
        <div className="h-6 w-24 bg-cream-dark rounded-full" />
        <div className="h-12 w-3/4 bg-cream-dark rounded" />
        <div className="h-10 w-48 bg-cream-dark rounded-full" />
        <div className="space-y-3 pt-8">
          <div className="h-4 w-full bg-cream-dark rounded" />
          <div className="h-4 w-full bg-cream-dark rounded" />
          <div className="h-4 w-2/3 bg-cream-dark rounded" />
        </div>
      </div>
    </div>
  )
}