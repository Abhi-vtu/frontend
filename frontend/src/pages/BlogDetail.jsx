import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaEye, FaHeart, FaComments, FaClock, FaUser, FaArrowLeft } from 'react-icons/fa'
import axios from 'axios'

const BlogDetail = () => {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPost()
  }, [slug])

  const fetchPost = async () => {
    try {
      const response = await axios.get(`/api/blog/posts/${slug}/`)
      setPost(response.data)
    } catch (error) {
      console.error('Error fetching post:', error)
      setError('Post not found')
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async () => {
    try {
      await axios.post(`/api/blog/posts/${slug}/like/`)
      setPost(prev => ({
        ...prev,
        likes_count: prev.likes_count + 1
      }))
    } catch (error) {
      console.error('Error liking post:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center pt-24">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500 mb-4"></div>
          <p className="text-pale-sky">Loading post...</p>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="text-4xl font-spartan font-bold mb-4">Post Not Found</h1>
          <p className="text-pale-sky mb-8">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog" className="btn-primary">
            ← Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-violet-600 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
          >
            <FaArrowLeft />
            Back to Blog
          </Link>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Post Header */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            {/* Category & Featured Badge */}
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-violet-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                {post.category}
              </span>
              {post.is_featured && (
                <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                  Featured
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-spartan font-extrabold mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-pale-sky">
              <div className="flex items-center gap-2">
                <FaUser className="text-purple-400" />
                <span>By {post.author_name}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaClock className="text-purple-400" />
                <span>{new Date(post.published_at || post.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <FaEye className="text-purple-400" /> {post.views_count}
                </span>
                <span className="flex items-center gap-1">
                  <FaHeart className="text-purple-400" /> {post.likes_count}
                </span>
                <span className="flex items-center gap-1">
                  <FaComments className="text-purple-400" /> {post.comments_count}
                </span>
              </div>
            </div>
          </motion.header>

          {/* Featured Image */}
          {post.featured_image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <img
                src={post.featured_image}
                alt={post.title}
                className="w-full h-64 md:h-96 object-cover rounded-2xl"
              />
            </motion.div>
          )}

          {/* Post Content */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-effect rounded-2xl p-8 md:p-12 mb-12"
          >
            <div 
              className="prose prose-lg prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </motion.article>

          {/* Tags */}
          {post.tags && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-12"
            >
              <h3 className="text-xl font-spartan font-bold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.split(',').map((tag, index) => (
                  <span
                    key={index}
                    className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-pale-sky"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-between glass-effect rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLike}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-violet-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                <FaHeart />
                Like ({post.likes_count})
              </motion.button>
              
              <div className="flex items-center gap-4 text-pale-sky">
                <span className="flex items-center gap-1">
                  <FaEye /> {post.views_count} views
                </span>
                <span className="flex items-center gap-1">
                  <FaComments /> {post.comments_count} comments
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="text-purple-400 hover:text-purple-300 p-2 rounded-lg hover:bg-white/5 transition-all">
                Share
              </button>
            </div>
          </motion.div>

          {/* Comments Section Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12 glass-effect rounded-2xl p-8"
          >
            <h3 className="text-2xl font-spartan font-bold mb-6">Comments</h3>
            <div className="text-center py-12">
              <FaComments className="text-6xl text-purple-400 mx-auto mb-4 opacity-50" />
              <p className="text-pale-sky">Comments system coming soon!</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default BlogDetail