import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { loadCollectionFromStorage } from './redux/features/collectionSlice'
import './App.css'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import CollectionPage from './pages/CollectionPage'

const App = () => {
  // Get dispatch function from Redux
  const dispatch = useDispatch()

  // Load collection from localStorage on app mount
  useEffect(() => {
    // This effect runs only once when component mounts
    dispatch(loadCollectionFromStorage())
  }, [dispatch])

  return (
    <BrowserRouter>
      <Routes>
        {/* Home page route - shows welcome screen with buttons */}
        <Route path='/' element={<HomePage />} />
        {/* Search page route - shows search bar and results */}
        <Route path='/search' element={<SearchPage />} />
        {/* Collection page route - shows saved items */}
        <Route path='/collection' element={<CollectionPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
