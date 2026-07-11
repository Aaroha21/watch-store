import { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import FilterSidebar from '../components/FilterSidebar'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import { searchProducts } from '../supabase/products'

const defaultFilters = {
  category: '',
  brands: [],
  minPrice: '',
  maxPrice: '',
  minRating: 0,
  sortBy: 'newest'
}

export default function Home({ searchTerm }) {
  const [products, setProducts] = useState([])
  const [filters, setFilters] = useState(defaultFilters)
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    const { data, error } = await searchProducts({
      query: searchTerm || '',
      category: filters.category,
      brands: filters.brands,
      minPrice: filters.minPrice === '' ? null : Number(filters.minPrice),
      maxPrice: filters.maxPrice === '' ? null : Number(filters.maxPrice),
      minRating: filters.minRating,
      sortBy: filters.sortBy
    })
    if (!error) setProducts(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [searchTerm, filters])

  return (
    <div>
      <Hero />

      {/* Mobile filter toggle */}
      <div className="md:hidden px-4 py-2">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full border rounded py-2 text-sm font-medium transition-colors duration-150 hover:bg-gray-100"
        >
          {showFilters ? 'Hide Filters ▲' : 'Show Filters ▼'}
        </button>
      </div>

      <div className="flex flex-col md:flex-row">
        <div className={`${showFilters ? 'block' : 'hidden'} md:block transition-all duration-300`}>
          <FilterSidebar filters={filters} onChange={setFilters} />
        </div>

        <div className="flex-1 px-6 py-4">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">No watches found matching your filters.</p>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-3">{products.length} results</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-[fadeIn_0.3s_ease-in-out]">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}