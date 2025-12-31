import { createSlice } from '@reduxjs/toolkit'

const collectionSlice = createSlice({
  name: 'collection',
  initialState: {
    // Array to store saved media items
    items: localStorage.getItem('mediaCollection')
      ? JSON.parse(localStorage.getItem('mediaCollection'))
      : [],
  },
  reducers: {
    // Action to add item to collection
    addToCollection: (state, action) => {
      // Check if item already exists in collection (by id)
      const exists = state.items.some((item) => item.id === action.payload.id)
      
      // Only add if it doesn't already exist
      if (!exists) {
        state.items.push(action.payload)
        // Immediately save to localStorage whenever collection changes
        localStorage.setItem('mediaCollection', JSON.stringify(state.items))
      }
    },
    
    // Action to remove item from collection
    removeFromCollection: (state, action) => {
      // Filter out the item with matching id
      state.items = state.items.filter((item) => item.id !== action.payload)
      // Save updated collection to localStorage
      localStorage.setItem('mediaCollection', JSON.stringify(state.items))
    },
    
    // Action to load collection from localStorage
    loadCollectionFromStorage: (state) => {
      const saved = localStorage.getItem('mediaCollection')
      if (saved) {
        state.items = JSON.parse(saved)
      }
    },
    
    // Action to clear entire collection
    clearCollection: (state) => {
      state.items = []
      // Remove from localStorage
      localStorage.removeItem('mediaCollection')
    },
  },
})

export const {
  addToCollection,
  removeFromCollection,
  loadCollectionFromStorage,
  clearCollection,
} = collectionSlice.actions

export default collectionSlice.reducer
