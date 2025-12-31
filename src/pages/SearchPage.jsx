import React from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import ResultGrid from '../components/ResultGrid'

const SearchPage = () => {
  // Get navigate function for routing
  const navigate = useNavigate()

  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-black'>
      {/* Animated Background Blobs */}
      <div className='fixed inset-0 pointer-events-none'>
        <div className='absolute -top-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob'></div>
        <div className='absolute -bottom-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob' style={{animationDelay: '2s'}}></div>
        <div className='absolute top-1/2 left-1/3 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob' style={{animationDelay: '4s'}}></div>
      </div>

      <div className='relative z-10'>
        {/* Header Section - Hero Banner Style */}
        <div className='relative overflow-hidden bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border-b border-slate-700/50'>
          <div className='relative px-4 sm:px-8 py-12 sm:py-16'>
            {/* Back button to home */}
            <button
              onClick={() => navigate('/')}
              className='mb-8 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-semibold text-sm sm:text-base'
            >
              <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
              </svg>
              Back to Home
            </button>

            {/* Page title and description */}
            <div className='max-w-3xl'>
              <h1 className='text-4xl sm:text-5xl md:text-6xl font-black mb-3 bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent'>
                Discover Content
              </h1>
              <p className='text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl'>
                Search millions of stunning photos and videos. Find what you're looking for and save your favorites instantly.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className='relative px-4 sm:px-8 py-8 sm:py-12 max-w-7xl mx-auto'>
          {/* Search Bar Container */}
          <div className='bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 sm:p-8 shadow-2xl mb-8 hover:border-slate-700/80 transition-colors duration-300'>
            <SearchBar />
          </div>

          {/* Results Section */}
          <ResultGrid />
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
      `}</style>
    </div>
  )
}

export default SearchPage
