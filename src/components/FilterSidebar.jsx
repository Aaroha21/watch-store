import { useEffect, useState } from 'react'
import { getBrands } from '../supabase/products'

const categories = ['All', 'Analog', 'Digital', 'Smart', 'Luxury']
const ratingOptions = [4, 3, 2, 1]

export default function FilterSidebar({ filters, onChange }) {
  const [brandList, setBrandList] = useState([])

  useEffect(() => {
    getBrands().then(({ data }) => setBrandList(data))
  }, [])

  const toggleBrand = (brand) => {
    const updated = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand]
    onChange({ ...filters, brands: updated })
  }

  const resetFilters = () => {
    onChange({
      category: '',
      brands: [],
      minPrice: '',
      maxPrice: '',
      minRating: 0,
      sortBy: 'newest'
    })
  }

  return (
    <div className="w-full md:w-64 shrink-0 p-4 border-r bg-white">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">Filters</h3>
        <button
          onClick={resetFilters}
          className="text-xs text-blue-600 hover:underline transition-colors duration-150"
        >
          Clear all
        </button>
      </div>

      {/* Category */}
      <div className="mb-6">
        <h4 className="font-semibold text-sm mb-2">Category</h4>
        <div className="space-y-1">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={cat === 'All' ? filters.category === '' : filters.category === cat}
                onChange={() => onChange({ ...filters, category: cat === 'All' ? '' : cat })}
                className="accent-black transition-transform duration-150 group-hover:scale-110"
              />
              <span className="group-hover:text-black transition-colors duration-150">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      {brandList.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold text-sm mb-2">Brand</h4>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {brandList.map((brand) => (
              <label key={brand} className="flex items-center gap-2 text-sm cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="accent-black transition-transform duration-150 group-hover:scale-110"
                />
                <span className="group-hover:text-black transition-colors duration-150">{brand}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-semibold text-sm mb-2">Price Range</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
            className="w-full border rounded px-2 py-1 text-sm transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <span className="text-gray-400">–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
            className="w-full border rounded px-2 py-1 text-sm transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <h4 className="font-semibold text-sm mb-2">Customer Rating</h4>
        <div className="space-y-1">
          {ratingOptions.map((r) => (
            <label key={r} className="flex items-center gap-2 text-sm cursor-pointer group">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === r}
                onChange={() => onChange({ ...filters, minRating: r })}
                className="accent-black transition-transform duration-150 group-hover:scale-110"
              />
              <span className="text-yellow-500 group-hover:scale-105 transition-transform duration-150">
                {'★'.repeat(r)}{'☆'.repeat(5 - r)}
              </span>
              <span className="text-gray-500 text-xs">& up</span>
            </label>
          ))}
          {filters.minRating > 0 && (
            <button
              onClick={() => onChange({ ...filters, minRating: 0 })}
              className="text-xs text-blue-600 hover:underline mt-1"
            >
              Clear rating
            </button>
          )}
        </div>
      </div>

      {/* Sort By */}
      <div>
        <h4 className="font-semibold text-sm mb-2">Sort By</h4>
        <select
          value={filters.sortBy}
          onChange={(e) => onChange({ ...filters, sortBy: e.target.value })}
          className="w-full border rounded px-2 py-1.5 text-sm transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          <option value="newest">Newest First</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
          <option value="rating">Avg. Customer Rating</option>
        </select>
      </div>
    </div>
  )
}