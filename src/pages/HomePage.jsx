import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const HomePage = () => {
  const navigate = useNavigate()
  const collectionCount = useSelector((state) => state.collection.items.length)
  const [hoveredStat, setHoveredStat] = useState(null)

  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-black overflow-hidden relative'>
      {/* Animated Background */}
      <div className='fixed inset-0 pointer-events-none'>
        <div className='absolute -top-60 -right-60 w-96 h-96 bg-cyan-500/40 rounded-full blur-3xl animate-blob opacity-30'></div>
        <div className='absolute -bottom-60 -left-60 w-96 h-96 bg-purple-500/40 rounded-full blur-3xl animate-blob opacity-30' style={{animationDelay: '2s'}}></div>
        <div className='absolute top-1/2 left-1/3 w-80 h-80 bg-blue-500/30 rounded-full blur-3xl animate-blob opacity-20' style={{animationDelay: '4s'}}></div>
        
        {/* Animated gradient background */}
        <div className='absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent animate-slideGradient'></div>
        
        {/* Abstract mesh/particle effect behind hero */}
        <div className='absolute top-1/3 left-1/2 transform -translate-x-1/2 w-96 h-96 opacity-10'>
          <div className='absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 blur-3xl animate-pulse' style={{animationDuration: '4s'}}></div>
          <div className='absolute inset-20 rounded-full border border-cyan-400/30 animate-spin' style={{animationDuration: '20s'}}></div>
        </div>
      </div>

      {/* Content */}
      <div className='relative z-10 min-h-screen flex flex-col'>
        {/* Nav */}
        <nav className='px-3 sm:px-6 lg:px-10 py-4 sm:py-6 flex justify-between items-center'>
          <div className='flex items-center gap-2 sm:gap-3 group cursor-pointer hover:scale-105 transition-transform'>
            <div className='w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/40'>
              <svg className='w-5 sm:w-6 h-5 sm:h-6 text-white' fill='currentColor' viewBox='0 0 20 20'>
                <path d='M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm2-1a1 1 0 00-1 1v8a1 1 0 001 1h12a1 1 0 001-1V6a1 1 0 00-1-1H4z' />
              </svg>
            </div>
            <span className='text-white font-bold text-sm sm:text-lg hidden sm:block'>MediaHub</span>
          </div>

          <button
            onClick={() => navigate('/collection')}
            className='px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg bg-gradient-to-r from-purple-500/30 to-pink-500/30 border border-purple-400/50 hover:border-purple-400/80 text-purple-200 hover:text-purple-100 font-bold transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30 text-sm sm:text-base'
          >
            <span>{collectionCount}</span>
          </button>
        </nav>

        {/* Hero Content */}
        <div className='flex-1 flex flex-col justify-center items-center px-3 sm:px-6 lg:px-10 py-8 sm:py-12 min-h-screen'>
          {/* Main Section */}
          <div className='w-full max-w-4xl animate-fadeIn'>
            {/* Top Badge - Floating Animation */}
            <div className='flex justify-center mb-6 sm:mb-12 animate-slideDown'>
              <div className='inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 backdrop-blur-sm hover:border-cyan-400/80 transition-all duration-300 animate-float'>
                <span className='w-2.5 sm:w-3 h-2.5 sm:h-3 bg-cyan-400 rounded-full animate-pulse'></span>
                <span className='text-cyan-300 font-semibold text-xs sm:text-base'>Explore, Save & Organize</span>
              </div>
            </div>

            {/* Main Title */}
            <h1 className='text-center text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4 sm:mb-8 animate-slideDown leading-tight' style={{animationDelay: '0.1s'}}>
              <span className='bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-lg'>
                MediaHub
              </span>
            </h1>

            {/* Subtitle */}
            <p className='text-center text-gray-300 text-xs sm:text-base lg:text-lg mb-8 sm:mb-16 max-w-2xl mx-auto leading-relaxed animate-slideDown px-2' style={{animationDelay: '0.2s'}}>
              Discover millions of stunning photos and videos. Build, organize, and manage your personal collection with ease.
            </p>

            {/* Big Buttons with Large Gaps */}
            <div className='flex flex-col gap-4 sm:gap-6 lg:gap-8 max-w-xl mx-auto animate-slideDown px-2' style={{animationDelay: '0.3s'}}>
              {/* Search Button */}
              <button
                onClick={() => navigate('/search')}
                className='group relative w-full px-4 sm:px-8 py-4 sm:py-6 lg:py-8 rounded-xl sm:rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm sm:text-lg lg:text-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl shadow-cyan-500/40 hover:shadow-cyan-500/60 flex items-center justify-center gap-2 sm:gap-3 overflow-hidden'
              >
                <div className='absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                <svg className='w-5 sm:w-6 lg:w-7 h-5 sm:h-6 lg:h-7 transition-transform group-hover:rotate-12 relative z-10' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
                </svg>
                <span className='relative z-10'>Search Photos & Videos</span>
              </button>

              {/* Collection Button */}
              <button
                onClick={() => navigate('/collection')}
                className='group relative w-full px-4 sm:px-8 py-4 sm:py-6 lg:py-8 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-bold text-sm sm:text-lg lg:text-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 flex items-center justify-center gap-2 sm:gap-3 overflow-hidden'
              >
                <div className='absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                <svg className='w-5 sm:w-6 lg:w-7 h-5 sm:h-6 lg:h-7 transition-transform group-hover:scale-125 relative z-10' fill='currentColor' viewBox='0 0 20 20'>
                  <path d='M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z' />
                </svg>
                <span className='relative z-10'>My Collection</span>
              </button>
            </div>

            {/* Stats Section - Glassmorphic Cards */}
            <div className='mt-8 sm:mt-16 lg:mt-20 grid grid-cols-3 gap-2 sm:gap-4 lg:gap-8 animate-slideDown px-2' style={{animationDelay: '0.4s'}}>
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredStat(idx)}
                  onMouseLeave={() => setHoveredStat(null)}
                  className='text-center p-3 sm:p-6 lg:p-10 rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/50 backdrop-blur-lg hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/20 transform hover:scale-105 hover:-translate-y-2 group cursor-pointer'
                >
                  <div className='text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1 sm:mb-2'>
                    {idx === 0 ? '10M+' : idx === 1 ? '2' : '∞'}
                  </div>
                  <p className='text-gray-400 text-xs sm:text-sm font-semibold'>
                    {idx === 0 ? 'Resources' : idx === 1 ? 'Sources' : 'Unlimited'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -50px) scale(1.1); }
          66% { transform: translate(-50px, 50px) scale(0.95); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideDown {
          from { 
            opacity: 0;
            transform: translateY(-30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }

        @keyframes slideGradient {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .animate-blob {
          animation: blob 8s infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-slideGradient {
          animation: slideGradient 4s linear infinite;
        }
      `}</style>
    </div>
  )
}

export default HomePage
