import { configureStore } from '@reduxjs/toolkit'
import searchReducer from './features/searchSlice'
import collectionReducer from './features/collectionSlice'

// configureStore creates a Redux store with default middleware and DevTools support
// It accepts an object with reducers that manage different parts of the application state
export const store = configureStore({
  reducer: {
    // searchReducer handles the search results state (photos, loading, error)
    search: searchReducer,
    // collectionReducer handles the saved collection state
    collection: collectionReducer,
  },
})

export default store
