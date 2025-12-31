import React from 'react'
import { useSelector } from 'react-redux'
import ResultCard from './ResultCard'

const ResultGrid = () => {
  // Get search results and loading state from Redux store
  const { results, loading, error } = useSelector((state) => state.search)

  // Show loading state with skeleton loaders
  if (loading) {
    return (
      <div>
        <p className='text-gray-400 mb-6 text-center'>Searching for amazing content...</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
          {/* Display 12 skeleton loaders while loading */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className='bg-slate-700/50 rounded-lg sm:rounded-2xl overflow-hidden aspect-square animate-pulse border border-slate-600/50'
            >
              <div className='w-full h-full bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700' />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Show error message if fetch failed
  if (error) {
    return (
      <div className='bg-gradient-to-r from-red-900/20 to-red-900/10 border border-red-500/50 backdrop-blur-sm text-red-300 px-6 sm:px-8 py-6 sm:py-8 rounded-2xl text-center'>
        <div className='flex items-center justify-center gap-3 mb-3'>
          <svg className='w-6 h-6 flex-shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
          </svg>
          <h3 className='font-bold text-lg'>Error Loading Results</h3>
        </div>
        <p className='text-red-300/80 mb-4'>{error}</p>
        <p className='text-sm text-red-400'>Please try again or use different search terms</p>
      </div>
    )
  }

  // Show empty state if no results found
  if (!results || results.length === 0) {
    return (
      <div className='text-center py-16 sm:py-20'>
        <svg className='w-16 h-16 text-gray-500 mx-auto mb-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
        </svg>
        <p className='text-gray-400 text-lg font-medium mb-2'>No results found</p>
        <p className='text-gray-500'>Try a different search term or check your spelling</p>
      </div>
    )
  }

  return (
    <div>
      {/* Results count */}
      <p className='text-gray-300 mb-8 text-center font-medium'>
        Found <span className='text-cyan-400 font-bold text-lg'>{results.length}</span> amazing results!
      </p>

      {/* Results grid - responsive columns based on screen size */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
        {/* Render a ResultCard for each search result */}
        {results.map((item) => (
          <ResultCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default ResultGrid

