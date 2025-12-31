import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCollection, removeFromCollection } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {
  // Get all collection items from Redux store
  const collectionItems = useSelector((state) => state.collection.items)
  // Get dispatch function to trigger Redux actions
  const dispatch = useDispatch()
  // State to track if image is loaded successfully
  const [imageLoaded, setImageLoaded] = useState(false)

  // Check if current item is in the collection
  const isInCollection = collectionItems.some((collItem) => collItem.id === item.id)

  // Handle adding item to collection
  const handleAddToCollection = () => {
    dispatch(addToCollection(item))
  }

  // Handle removing item from collection
  const handleRemoveFromCollection = () => {
    dispatch(removeFromCollection(item.id))
  }

  // Toggle between adding and removing
  const handleToggleSave = () => {
    if (isInCollection) {
      handleRemoveFromCollection()
    } else {
      handleAddToCollection()
    }
  }

  return (
    <div className='group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col border border-slate-700/50 hover:border-cyan-400/50 transform hover:scale-105'>
      
      {/* Image Container */}
      <div className='relative overflow-hidden bg-slate-800 aspect-square'>
        {/* Show loading skeleton while image is loading */}
        {!imageLoaded && (
          <div className='absolute inset-0 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-pulse' />
        )}
        
        {/* Image element */}
        <img
          src={item.thumb}
          alt={item.title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-125 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Overlay that appears on hover */}
        <div className='absolute inset-0 bg-black opacity-0 group-hover:opacity-60 transition-opacity duration-300' />

        {/* Media type badge */}
        <div className='absolute top-3 right-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-2 sm:px-3 py-1 rounded-lg text-xs font-bold uppercase shadow-lg'>
          {item.type}
        </div>

        {/* Save button - Always visible on mobile, shows on hover on desktop */}
        <button
          onClick={handleToggleSave}
          className={`absolute bottom-2 sm:bottom-3 right-2 sm:right-3 p-2 sm:p-3 rounded-full transition-all duration-300 shadow-lg transform sm:group-hover:opacity-100 sm:opacity-0 opacity-100 hover:scale-110 ${
            isInCollection
              ? 'bg-red-500 hover:bg-red-600'
              : 'bg-cyan-500 hover:bg-cyan-600'
          }`}
          title={isInCollection ? 'Remove from collection' : 'Add to collection'}
        >
          {isInCollection ? (
            // Heart filled icon (when in collection)
            <svg className='w-4 sm:w-6 h-4 sm:h-6 text-white' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' />
            </svg>
          ) : (
            // Heart outline icon (when not in collection)
            <svg className='w-4 sm:w-6 h-4 sm:h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' />
            </svg>
          )}
        </button>

        {/* Download button - appears on hover */}
        <a
          href={item.downloadUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='absolute top-2 sm:top-3 left-2 sm:left-3 p-2 sm:p-3 bg-white/20 hover:bg-white/40 rounded-full transition-all duration-300 shadow-lg transform group-hover:opacity-100 opacity-0 backdrop-blur-sm'
          title='View & Download'
        >
          <svg className='w-4 sm:w-6 h-4 sm:h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' />
          </svg>
        </a>
      </div>

      {/* Info Section */}
      <div className='flex-1 p-3 sm:p-4 flex flex-col'>
        {/* Title */}
        <h3 className='text-white font-bold line-clamp-2 mb-2 text-xs sm:text-sm group-hover:text-cyan-300 transition-colors'>
          {item.title}
        </h3>

        {/* Author */}
        <p className='text-gray-400 text-xs mb-auto flex items-center gap-1'>
          <span className='w-1 h-1 bg-cyan-400 rounded-full'></span>
          <span className='text-cyan-400 font-medium truncate'>{item.author}</span>
        </p>

        {/* Status badge for collection */}
        {isInCollection && (
          <div className='mt-3 px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300 text-xs font-semibold text-center'>
            ✓ Saved
          </div>
        )}
      </div>
    </div>
  )
}

export default ResultCard
