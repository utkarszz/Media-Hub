import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// API keys from environment variables
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY

// createAsyncThunk generates action creators and handles async operations
// It automatically dispatches pending, fulfilled, and rejected actions
export const fetchSearchResults = createAsyncThunk(
  'search/fetchResults',
  // First parameter: query (search term), second: type (photo or video)
  async ({ query, type }, { rejectWithValue }) => {
    try {
      let response

      // If type is 'photo', use Unsplash API
      if (type === 'photo') {
        response = await axios.get('https://api.unsplash.com/search/photos', {
          params: {
            query: query,
            // client_id is the API key for Unsplash
            client_id: UNSPLASH_KEY,
            per_page: 20, // Get 20 results per request
          },
        })
        // Map Unsplash response to standardized format
        return {
          results: response.data.results.map((photo) => ({
            id: photo.id,
            url: photo.urls.regular,
            thumb: photo.urls.small,
            title: photo.alt_description || 'Untitled',
            author: photo.user?.name || 'Unknown',
            type: 'photo',
            downloadUrl: photo.urls.full,
          })),
          type: 'photo',
        }
      }
      // If type is 'video', use Pexels API
      else if (type === 'video') {
        response = await axios.get('https://api.pexels.com/videos/search', {
          headers: {
            // Authorization header for Pexels API
            Authorization: PEXELS_KEY,
          },
          params: {
            query: query,
            per_page: 20,
          },
        })
        // Map Pexels response to standardized format
        return {
          results: response.data.videos.map((video) => ({
            id: video.id,
            url: video.image, // Thumbnail
            thumb: video.image,
            title: video.user?.name || 'Untitled',
            author: video.user?.name || 'Unknown',
            type: 'video',
            downloadUrl: video.video_files[0]?.link || '',
          })),
          type: 'video',
        }
      }
    } catch (error) {
      // If there's an error, return it in a standardized way
      return rejectWithValue(error.message || 'Failed to fetch results')
    }
  }
)

// createSlice combines action creators and reducers into one
const searchSlice = createSlice({
  // Name of the slice - used as prefix for action types
  name: 'search',
  // Initial state
  initialState: {
    results: [], // Array to store search results
    loading: false, // Boolean to track if data is being fetched
    error: null, // Store error messages if fetch fails
    currentQuery: '', // Store the current search query
    currentType: 'photo', // Store the current media type (photo or video)
  },
  // Reducers are synchronous action handlers
  reducers: {
    // Action to clear search results
    clearResults: (state) => {
      state.results = []
      state.error = null
    },
    // Action to set current query
    setCurrentQuery: (state, action) => {
      state.currentQuery = action.payload
    },
    // Action to set current media type
    setCurrentType: (state, action) => {
      state.currentType = action.payload
    },
  },
  // extraReducers handle async thunk actions (pending, fulfilled, rejected)
  extraReducers: (builder) => {
    // Handle pending state - when fetch is in progress
    builder.addCase(fetchSearchResults.pending, (state) => {
      state.loading = true
      state.error = null
    })
    // Handle fulfilled state - when fetch is successful
    .addCase(fetchSearchResults.fulfilled, (state, action) => {
      state.loading = false
      state.results = action.payload.results
      state.currentType = action.payload.type
    })
    // Handle rejected state - when fetch fails
    .addCase(fetchSearchResults.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
      state.results = []
    })
  },
})

// Export actions so components can dispatch them
export const { clearResults, setCurrentQuery, setCurrentType } = searchSlice.actions

// Export the reducer as default
export default searchSlice.reducer
