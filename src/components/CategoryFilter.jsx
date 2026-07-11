const categories = ['All', 'Analog', 'Digital', 'Smart', 'Luxury']

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <div className="flex gap-2 px-6 py-4 overflow-x-auto">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat === 'All' ? '' : cat)}
          className={`px-4 py-1 rounded-full border text-sm whitespace-nowrap ${
            (selected === '' && cat === 'All') || selected === cat
              ? 'bg-black text-white'
              : 'bg-white text-black'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}