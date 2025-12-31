import axios from 'axios'

// Get API keys from environment variables
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY

// Function to fetch photos from Unsplash API
export async function fetchPhotosFromUnsplash(query) {
  try {
    // Make GET request to Unsplash search endpoint
    const response = await axios.get('https://api.unsplash.com/search/photos', {
      params: {
        query: query, // Search term
        client_id: UNSPLASH_KEY, // API key
        per_page: 20, // Number of results to fetch
      },
    })
    
    // Map response to standardized format for our app
    return response.data.results.map((photo) => ({
      id: photo.id,
      url: photo.urls.regular, // Full size image URL
      thumb: photo.urls.small, // Thumbnail image URL
      title: photo.alt_description || 'Untitled',
      author: photo.user?.name || 'Unknown',
      type: 'photo',
      downloadUrl: photo.urls.full,
    }))
  } catch (error) {
    console.error('Error fetching photos from Unsplash:', error)
    throw error
  }
}

// Function to fetch videos from Pexels API
export async function fetchVideosFromPexels(query) {
  try {
    // Make GET request to Pexels video search endpoint
    const response = await axios.get('https://api.pexels.com/videos/search', {
      headers: {
        // Authorization header using API key
        Authorization: PEXELS_KEY,
      },
      params: {
        query: query, // Search term
        per_page: 20, // Number of results to fetch
      },
    })
    
    // Map response to standardized format
    return response.data.videos.map((video) => ({
      id: video.id,
      url: video.image, // Video thumbnail
      thumb: video.image,
      title: video.user?.name || 'Untitled',
      author: video.user?.name || 'Unknown',
      type: 'video',
      downloadUrl: video.video_files[0]?.link || '',
    }))
  } catch (error) {
    console.error('Error fetching videos from Pexels:', error)
    throw error
  }
}