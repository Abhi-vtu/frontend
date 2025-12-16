import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Send, AlertCircle } from 'lucide-react';
import api from '../utils/api';

const CreateBlog = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: '',
    tags: '',
  });

  useEffect(() => {
    fetchCategories();
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login?redirect=/create-blog');
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/blog/categories/');
      setCategories(response.data.results || response.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Check if user selected "Add New Category"
    if (name === 'category' && value === '__new__') {
      setShowNewCategoryInput(true);
      setFormData(prev => ({
        ...prev,
        [name]: ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    setError('');
  };

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) {
      setError('Please enter a category name');
      return;
    }

    try {
      const response = await api.post('/blog/categories/', {
        name: newCategoryName.trim(),
        slug: newCategoryName.trim().toLowerCase().replace(/\s+/g, '-'),
        description: `${newCategoryName} category`
      });

      // Add new category to the list
      setCategories(prev => [...prev, response.data]);
      
      // Set the new category as selected
      setFormData(prev => ({
        ...prev,
        category: response.data.name
      }));

      // Reset and hide input
      setNewCategoryName('');
      setShowNewCategoryInput(false);
      setError('');
    } catch (error) {
      console.error('Error creating category:', error);
      setError(error.response?.data?.detail || 'Failed to create category');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Create blog post with 'pending' status for admin approval
      await api.post('/blog/posts/', {
        ...formData,
        status: 'pending', // Always set to pending for user submissions
      });

      setSuccess(true);
      
      // Reset form
      setFormData({
        title: '',
        content: '',
        excerpt: '',
        category: '',
        tags: '',
      });

      // Show success message and redirect after 3 seconds
      setTimeout(() => {
        navigate('/blog');
      }, 3000);

    } catch (error) {
      console.error('Error creating blog post:', error);
      setError(error.response?.data?.detail || 'Failed to submit blog post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#03045e] via-[#023e8a] to-[#0077b6] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-md w-full text-center border border-white/20"
        >
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Blog Post Submitted!</h2>
          <p className="text-gray-300 mb-4">
            Your blog post has been submitted for review. Our admin team will review it and publish it once approved.
          </p>
          <p className="text-sm text-gray-400">
            Redirecting to blog page...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#03045e] via-[#023e8a] to-[#0077b6] py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#00b4d8] to-[#90e0ef] rounded-2xl mb-4">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Create Blog Post
          </h1>
          <p className="text-xl text-gray-300">
            Share your knowledge with the community
          </p>
          <div className="mt-4 bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-200 text-left">
                Your blog post will be submitted for admin review. Once approved, it will be published on the blog page.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
        >
          {error && (
            <div className="mb-6 bg-red-500/20 border border-red-500/50 rounded-lg p-4">
              <p className="text-red-200 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent"
                placeholder="Enter an engaging title for your blog post"
              />
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Excerpt *
              </label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                required
                rows="2"
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent resize-none"
                placeholder="Write a brief summary (150-200 characters)"
              />
              <p className="text-xs text-gray-400 mt-1">
                {formData.excerpt.length} characters
              </p>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Content *
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                rows="12"
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent resize-none font-mono text-sm"
                placeholder="Write your blog content here. You can use HTML tags for formatting."
              />
              <p className="text-xs text-gray-400 mt-1">
                HTML formatting supported: &lt;h2&gt;, &lt;p&gt;, &lt;strong&gt;, &lt;em&gt;, &lt;ul&gt;, &lt;ol&gt;, &lt;a&gt;, etc.
              </p>
            </div>

            {/* Category and Tags Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Category *
                </label>
                {!showNewCategoryInput ? (
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required={!showNewCategoryInput}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent"
                  >
                    <option value="" className="bg-gray-800">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name} className="bg-gray-800">
                        {cat.name}
                      </option>
                    ))}
                    <option value="__new__" className="bg-gray-800 text-[#00b4d8]">
                      + Add New Category
                    </option>
                  </select>
                ) : (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleCreateCategory()}
                        placeholder="Enter new category name"
                        className="flex-1 px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={handleCreateCategory}
                        className="px-4 py-3 bg-[#00b4d8] text-white rounded-lg hover:bg-[#0096c7] transition-colors whitespace-nowrap"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowNewCategoryInput(false);
                          setNewCategoryName('');
                        }}
                        className="px-4 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                    {formData.category && (
                      <p className="text-xs text-green-400">
                        ✓ Category "{formData.category}" selected
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Tags
                </label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent"
                  placeholder="technology, design, tutorial"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Separate tags with commas
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-between pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() => navigate('/blog')}
                className="px-6 py-3 text-gray-300 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-[#00b4d8] to-[#90e0ef] text-white font-bold rounded-lg hover:shadow-lg hover:shadow-[#00b4d8]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Submit for Review</span>
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10"
        >
          <h3 className="text-lg font-bold text-white mb-3">Submission Guidelines</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex items-start">
              <span className="text-[#00b4d8] mr-2">•</span>
              <span>Write original, high-quality content</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#00b4d8] mr-2">•</span>
              <span>Use proper grammar and formatting</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#00b4d8] mr-2">•</span>
              <span>Choose relevant categories and tags</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#00b4d8] mr-2">•</span>
              <span>Your post will be reviewed within 24-48 hours</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#00b4d8] mr-2">•</span>
              <span>You'll be notified once your post is published</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateBlog;
