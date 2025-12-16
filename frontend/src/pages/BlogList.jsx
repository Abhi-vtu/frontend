import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaEye, FaHeart, FaComments, FaClock } from 'react-icons/fa'
import axios from 'axios'
import { Link } from 'react-router-dom'

const BlogList = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchPosts()
    fetchCategories()
  }, [selectedCategory])

  const fetchPosts = async () => {
    try {
      const response = await axios.get('/api/blog/posts/')
      // Handle both paginated and non-paginated responses
      const postsData = response.data.results || response.data
      setPosts(Array.isArray(postsData) ? postsData : [])
    } catch (error) {
      console.error('Error fetching posts:', error)
      setPosts([]) // Set empty array on error
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/blog/categories/')
      // Handle both paginated and non-paginated responses
      const categoriesData = response.data.results || response.data
      setCategories(Array.isArray(categoriesData) ? categoriesData : [])
    } catch (error) {
      console.error('Error fetching categories:', error)
      setCategories([]) // Set empty array on error
    }
  }

  const filteredPosts = selectedCategory === 'all'
    ? posts
    : posts.filter(post => post.category === selectedCategory)

  return (
    <section className="min-h-screen bg-gradient-to-b from-navy-deep to-navy py-24 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-spartan font-extrabold mb-4">
            Our <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-pale-sky text-lg md:text-xl max-w-2xl mx-auto mb-6">
            Insights, tutorials, and stories from our creative journey
          </p>
          <Link to="/create-blog">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-cyan-blue to-cyan text-white font-poppins font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan/50 transition-all"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Write a Post
            </motion.button>
          </Link>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-3 rounded-lg font-poppins font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-cyan-blue to-cyan text-white'
                : 'glass-effect text-pale-sky hover:text-cyan'
            }`}
          >
            All Posts
          </button>
          {categories && categories.length > 0 && categories.map((category) => (
            <button
              key={category.slug}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-6 py-3 rounded-lg font-poppins font-medium transition-all ${
                selectedCategory === category.name
                  ? 'bg-gradient-to-r from-cyan-blue to-cyan text-white'
                  : 'glass-effect text-pale-sky hover:text-cyan'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan"></div>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-pale-sky text-xl">No posts found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

const BlogCard = ({ post, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-effect rounded-2xl overflow-hidden card-hover group"
    >
      {/* Featured Image */}
      <div className="relative h-48 bg-gradient-to-br from-cyan-blue to-light-cyan overflow-hidden">
        {post.featured_image ? (
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl font-spartan font-bold text-white opacity-20">
              {post.title.charAt(0)}
            </span>
          </div>
        )}
        {post.is_featured && (
          <div className="absolute top-4 right-4 bg-cyan text-white px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category & Date */}
        <div className="flex items-center justify-between mb-3 text-sm">
          <span className="text-light-cyan font-medium">{post.category}</span>
          <span className="text-pale-sky flex items-center gap-1">
            <FaClock className="text-xs" />
            {new Date(post.published_at || post.created_at).toLocaleDateString()}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-spartan font-bold text-ice mb-3 line-clamp-2 group-hover:text-cyan transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-pale-sky mb-4 line-clamp-3">{post.excerpt}</p>

        {/* Meta */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="flex gap-4 text-sm text-light-cyan">
            <span className="flex items-center gap-1">
              <FaEye /> {post.views_count}
            </span>
            <span className="flex items-center gap-1">
              <FaHeart /> {post.likes_count}
            </span>
            <span className="flex items-center gap-1">
              <FaComments /> {post.comments_count}
            </span>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="text-cyan hover:text-light-cyan font-medium text-sm transition-colors"
          >
            Read More →
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default BlogList
