import React from 'react'

const Tabs = ({ activeTab, onTabChange }) => {
  // Array of tab options
  const tabs = [
    {
      id: 'all',
      label: 'All Items',
      icon: (
        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
        </svg>
      ),
    },
    {
      id: 'photos',
      label: 'Photos',
      icon: (
        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
        </svg>
      ),
    },
    {
      id: 'videos',
      label: 'Videos',
      icon: (
        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z' />
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
        </svg>
      ),
    },
  ]

  return (
    <div className='flex gap-3 flex-wrap mb-8'>
      {/* Map through tabs and create a button for each */}
      {tabs.map((tab) => (
        <button
          key={tab.id}
          // Check if this tab is active and apply different styles
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 text-sm sm:text-base ${
            activeTab === tab.id
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50 scale-105'
              : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 border border-slate-600/50'
          }`}
        >
          {/* Tab icon */}
          {tab.icon}
          {/* Tab label */}
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  )
}

export default Tabs
