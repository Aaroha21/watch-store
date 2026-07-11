export default function StarRating({ rating = 0, size = 'text-sm', showNumber = true }) {
  const clamped = Math.max(0, Math.min(5, rating || 0))
  const percentage = (clamped / 5) * 100

  return (
    <div className={`flex items-center gap-1 ${size}`}>
      <div className="relative inline-block leading-none">
        {/* empty stars (background) */}
        <div className="text-gray-300">★★★★★</div>
        {/* filled stars (foreground, clipped by width %) */}
        <div
          className="text-yellow-500 absolute top-0 left-0 overflow-hidden whitespace-nowrap"
          style={{ width: `${percentage}%` }}
        >
          ★★★★★
        </div>
      </div>
      {showNumber && (
        <span className="text-gray-400 text-xs">({clamped.toFixed(1)})</span>
      )}
    </div>
  )
}