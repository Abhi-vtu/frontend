import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for adding auth token and debugging
api.interceptors.request.use(
  (config) => {
    // Add authentication token if available
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Token ${token}`
    }
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('API Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor for debugging and handling auth errors
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data)
    
    // Handle 401 Unauthorized errors
    if (error.response?.status === 401) {
      // Clear invalid token
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      
      // Redirect to login if not already there
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
        window.location.href = `/login?redirect=${window.location.pathname}`
      }
    }
    
    return Promise.reject(error)
  }
)

export const projectsAPI = {
  getAll: () => api.get('/projects/'),
  getFeatured: () => api.get('/projects/featured/'),
  getById: (id) => api.get(`/projects/${id}/`),
}

export const testimonialsAPI = {
  getAll: () => api.get('/testimonials/'),
}

export const servicesAPI = {
  getAll: () => api.get('/services/'),
}

export const contactAPI = {
  send: (data) => api.post('/contact/', data),
}

export const blogAPI = {
  // Public
  getPosts: () => api.get('/blog/posts/'),
  getPost: (slug) => api.get(`/blog/posts/${slug}/`),
  getFeatured: () => api.get('/blog/posts/featured/'),
  getCategories: () => api.get('/blog/categories/'),
  
  // User
  getMyPosts: () => api.get('/blog/posts/my_posts/'),
  createPost: (data) => api.post('/blog/posts/', data),
  updatePost: (slug, data) => api.put(`/blog/posts/${slug}/`, data),
  submitForReview: (slug) => api.post(`/blog/posts/${slug}/submit_for_review/`),
  likePost: (slug) => api.post(`/blog/posts/${slug}/like/`),
  
  // Comments
  getComments: (postSlug) => api.get(`/blog/comments/?post_slug=${postSlug}`),
  addComment: (data) => api.post('/blog/comments/', data),
}



export default api
