import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import ResultCard from '../components/ResultCard'
import Tabs from '../components/Tabs'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {
  // Get all collection items from Redux store
  const collectionItems = useSelector((state) => state.collection.items)
  // Get dispatch function to trigger Redux actions
  const dispatch = useDispatch()
  // Get navigate function for routing
  const navigate = useNavigate()
  // State to track which tab is active (all, photos, or videos)
  const [activeTab, setActiveTab] = useState('all')

  // Filter items based on active tab
  const filteredItems =
    activeTab === 'all'
      ? collectionItems
      : collectionItems.filter((item) => item.type === activeTab.slice(0, -1))

  // Handle clearing entire collection
  const handleClearCollection = () => {
    // Confirm before clearing
    if (window.confirm('Are you sure you want to clear your entire collection?')) {
      dispatch(clearCollection())
    }
  }

  // Handle tab change
  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
  }

  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-black'>
      {/* Animated Background Blobs */}
      <div className='fixed inset-0 pointer-events-none'>
        <div className='absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob'></div>
        <div className='absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000'></div>
      </div>

      <div className='relative z-10'>
        {/* Header Section */}
        <div className='relative overflow-hidden'>
          <div className='relative px-6 py-12 sm:px-8 sm:py-16 text-left sm:text-center'>
            {/* Back Button */}
            <button
              onClick={() => navigate('/')}
              className='mb-8 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-semibold'
            >
              <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
              </svg>
              Back to Home
            </button>

            {/* Page Title */}
            <div className='mb-6 sm:mb-8'>
              <h1 className='text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent'>
                My Collection
              </h1>

              {/* Item Count */}
              <p className='text-gray-300 text-lg'>
                You have <span className='text-pink-400 font-bold text-xl'>{collectionItems.length}</span> saved {collectionItems.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className='relative px-6 py-12 sm:px-8 max-w-7xl mx-auto'>
          {/* Empty State */}
          {collectionItems.length === 0 ? (
            <div className='text-center py-24'>
              {/* Empty state icon */}
              <div className='inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 mb-8'>
                <svg className='w-10 h-10 text-gray-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
                </svg>
              </div>
              
              <h2 className='text-2xl sm:text-3xl font-bold text-gray-400 mb-2'>No Saved Items</h2>
              <p className='text-gray-500 mb-8 max-w-md mx-auto'>Start searching for photos and videos, then save your favorites to build your personal media collection!</p>
              <button
                onClick={() => navigate('/')}
                className='bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg'
              >
                Start Searching
              </button>
            </div>
          ) : (
            <>
              {/* Tabs for filtering */}
              <Tabs activeTab={activeTab} onTabChange={handleTabChange} />

              {/* Results count and clear button */}
              <div className='flex justify-between items-center mb-8 gap-4 flex-wrap'>
                <p className='text-gray-300 font-medium'>
                  Showing <span className='text-pink-400 font-bold text-lg'>{filteredItems.length}</span> {activeTab === 'all' ? 'items' : activeTab}
                </p>
                <button
                  onClick={handleClearCollection}
                  className='bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2'
                >
                  <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                  </svg>
                  Clear Collection
                </button>
              </div>

              {/* Grid of collection items */}
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
                {/* Render a ResultCard for each item in collection */}
                {filteredItems.map((item) => (
                  <ResultCard key={item.id} item={item} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  )
}

export default CollectionPage
