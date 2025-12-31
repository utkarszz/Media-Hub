import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchSearchResults, setCurrentQuery, setCurrentType } from '../redux/features/searchSlice'

const SearchBar = ({ onSearch }) => {
  // State to store the search query input value
  const [query, setQuery] = useState('')
  // State to track current media type (photo or video)
  const [type, setType] = useState('photo')
  // State for animated placeholder cycling
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  // Get dispatch function from Redux
  const dispatch = useDispatch()

  // Placeholder texts that cycle
  const placeholders = ['Search photos...', 'Search videos...', 'Search collections...']

  // Cycle through placeholders every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  // Handle form submission when user clicks search or presses Enter
  const handleSearch = async (e) => {
    // Prevent default form submission behavior
    e.preventDefault()
    
    // Don't search if query is empty
    if (!query.trim()) {
      alert('Please enter a search query')
      return
    }

    // Dispatch async thunk to fetch search results
    dispatch(fetchSearchResults({ query, type }))
    // Call parent component's onSearch callback if provided
    if (onSearch) onSearch()
  }

  // Handle media type change (photo or video)
  const handleTypeChange = (newType) => {
    setType(newType)
    // Update Redux state with new type
    dispatch(setCurrentType(newType))
  }

  // Category chips for quick selection
  const categories = ['Nature', 'Tech', 'Art', 'Travel', 'People']

  const handleCategoryClick = (category) => {
    setQuery(category)
    // Auto-search on category click
    setTimeout(() => {
      dispatch(fetchSearchResults({ query: category, type }))
      if (onSearch) onSearch()
    }, 100)
  }

  return (
    <div className='w-full space-y-6'>
      {/* Form container */}
      <form onSubmit={handleSearch} className='space-y-6'>
        
        {/* Media Type Tabs */}
        <div className='flex gap-2 sm:gap-3 flex-wrap sm:flex-nowrap'>
          {/* Photo tab button */}
          <button
            type='button'
            onClick={() => handleTypeChange('photo')}
            className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-base ${
              type === 'photo'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50 scale-105'
                : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 border border-slate-600/50'
            }`}
          >
            <svg className='w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
            </svg>
            <span>Photos</span>
          </button>

          {/* Video tab button */}
          <button
            type='button'
            onClick={() => handleTypeChange('video')}
            className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-base ${
              type === 'video'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 border border-slate-600/50'
            }`}
          >
            <svg className='w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z' />
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
            </svg>
            <span>Videos</span>
          </button>
        </div>

        {/* Search Input Container with Soft Glow */}
        <div className='relative group'>
          <div className='absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl sm:rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
          <div className='relative flex gap-2 sm:gap-3 flex-col sm:flex-row'>
            {/* Input field for search query with animated placeholder */}
            <input
              type='text'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholders[placeholderIndex]}
              className='flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-slate-700/50 border border-slate-600/50 rounded-lg sm:rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 text-xs sm:text-base'
            />
            
            {/* Search submit button */}
            <button
              type='submit'
              className='bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 lg:px-8 rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap flex items-center justify-center gap-2 text-xs sm:text-base'
            >
              <svg className='w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
              </svg>
              <span className='hidden sm:inline'>Search</span>
            </button>
          </div>
        </div>

        {/* Category Chips */}
        <div className='flex flex-wrap gap-2 justify-center sm:justify-start'>
          {categories.map((category) => (
            <button
              key={category}
              type='button'
              onClick={() => handleCategoryClick(category)}
              className='px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm bg-gradient-to-r from-slate-700/60 to-slate-800/60 border border-slate-600/50 text-gray-300 hover:text-white hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/20 transition-all duration-300 transform hover:scale-110'
            >
              {category}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}

export default SearchBar
