import { useState, useEffect } from 'react'

export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(term)
  }

  const handleClear = () => {
    setTerm('')
    onSearch('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-xl relative">
      <input
        type="text"
        placeholder="Search watches..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="flex-1 min-w-0 px-3 py-2 pr-8 rounded-l text-black bg-white border border-gray-300
                   transition-shadow duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
      {term && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-[52px] top-1/2 -translate-y-1/2 text-gray-500 hover:text-black transition-colors duration-150"
        >
          ✕
        </button>
      )}
      <button
        type="submit"
        className="bg-yellow-500 px-4 rounded-r hover:bg-yellow-600 text-black font-medium shrink-0
                   transition-all duration-150 active:scale-95"
      >
        🔍
      </button>
    </form>
  )
}