export default function ProductSkeleton() {
  return (
    <div className="border rounded-lg p-3 animate-pulse">
      <div className="w-full h-48 bg-gray-200 rounded" />
      <div className="h-3 bg-gray-200 rounded mt-3 w-1/2" />
      <div className="h-4 bg-gray-200 rounded mt-2 w-3/4" />
      <div className="h-5 bg-gray-200 rounded mt-3 w-1/3" />
    </div>
  )
}
