import { useState, useEffect } from 'react'
import { supabase } from '../utils/supabase'

export default function FullDemo() {
  const [activeTab, setActiveTab] = useState('products')
  const [data, setData] = useState({
    products: [],
    categories: [],
    reviews: [],
    blogPosts: [],
    coupons: [],
    orders: []
  })
  const [loading, setLoading] = useState(true)
  const [realtimeEvents, setRealtimeEvents] = useState([])

  useEffect(() => {
    fetchAllData()
    setupRealtimeSubscriptions()
  }, [])

  const fetchAllData = async () => {
    setLoading(true)
    try {
      // Fetch all demo data
      const [
        productsRes,
        categoriesRes,
        reviewsRes,
        blogPostsRes,
        couponsRes,
        ordersRes
      ] = await Promise.all([
        supabase.from('products').select('*, categories(name)').limit(20),
        supabase.from('categories').select('*'),
        supabase.from('product_reviews').select('*, products(name)').limit(10),
        supabase.from('blog_posts').select('*').eq('status', 'published'),
        supabase.from('coupons').select('*').eq('is_active', true),
        supabase.from('orders').select('*').limit(10)
      ])

      setData({
        products: productsRes.data || [],
        categories: categoriesRes.data || [],
        reviews: reviewsRes.data || [],
        blogPosts: blogPostsRes.data || [],
        coupons: couponsRes.data || [],
        orders: ordersRes.data || []
      })
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const setupRealtimeSubscriptions = () => {
    const channel = supabase
      .channel('demo-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'products' },
        (payload) => {
          console.log('Real-time product change:', payload)
          setRealtimeEvents(prev => [...prev.slice(-4), {
            ...payload,
            table: 'products',
            timestamp: new Date().toLocaleTimeString()
          }])
          fetchAllData() // Refresh data
        }
      )
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          console.log('Real-time order change:', payload)
          setRealtimeEvents(prev => [...prev.slice(-4), {
            ...payload,
            table: 'orders',
            timestamp: new Date().toLocaleTimeString()
          }])
          fetchAllData() // Refresh data
        }
      )
      .subscribe()

    return () => channel.unsubscribe()
  }

  const addSampleProduct = async () => {
    const sampleProduct = {
      name: `Demo Product ${Date.now()}`,
      description: 'A real-time demo product added live!',
      price: Math.floor(Math.random() * 100) + 10,
      sku: `DEMO${Date.now()}`,
      stock_quantity: Math.floor(Math.random() * 50) + 1,
      is_featured: Math.random() > 0.5,
      tags: ['demo', 'realtime', 'test']
    }

    const { error } = await supabase.from('products').insert([sampleProduct])
    if (error) {
      console.error('Error adding product:', error)
    }
  }

  const tabs = [
    { id: 'products', name: 'Products', icon: '🛍️', count: data.products.length },
    { id: 'categories', name: 'Categories', icon: '📁', count: data.categories.length },
    { id: 'reviews', name: 'Reviews', icon: '⭐', count: data.reviews.length },
    { id: 'blog', name: 'Blog Posts', icon: '📝', count: data.blogPosts.length },
    { id: 'coupons', name: 'Coupons', icon: '🎫', count: data.coupons.length },
    { id: 'realtime', name: 'Real-time', icon: '📡', count: realtimeEvents.length }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading comprehensive demo data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">🎪 Supabase Full Demo</h1>
        <p className="text-gray-600 text-lg">Comprehensive showcase of all Supabase features with rich demo data</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="flex items-center space-x-2">
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
                <span className="bg-gray-100 text-gray-900 rounded-full px-2 py-1 text-xs">
                  {tab.count}
                </span>
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-96">
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Product Catalog</h2>
              <button
                onClick={addSampleProduct}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                Add Demo Product (Real-time)
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {data.products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                    <span className="text-4xl">📦</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-green-600">${product.price}</span>
                      {product.is_featured && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">Featured</span>
                      )}
                    </div>
                    <div className="mt-2 text-sm text-gray-500">
                      Stock: {product.stock_quantity} | SKU: {product.sku}
                    </div>
                    {product.categories && (
                      <div className="mt-2">
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {product.categories.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Product Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.categories.map((category) => (
                <div key={category.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{category.icon}</span>
                    <div>
                      <h3 className="font-semibold text-lg">{category.name}</h3>
                      <p className="text-gray-600 text-sm">{category.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Customer Reviews</h2>
            <div className="space-y-4">
              {data.reviews.map((review) => (
                <div key={review.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}>
                              ⭐
                            </span>
                          ))}
                        </div>
                        {review.is_verified_purchase && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <h4 className="font-semibold mb-2">{review.title}</h4>
                      <p className="text-gray-600 mb-2">{review.content}</p>
                      <p className="text-sm text-gray-500">
                        Product: {review.products?.name || 'Unknown Product'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'blog' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Blog Posts</h2>
            <div className="space-y-6">
              {data.blogPosts.map((post) => (
                <article key={post.id} className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {post.tags?.map((tag, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      Published: {new Date(post.published_at).toLocaleDateString()}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'coupons' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Active Coupons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.coupons.map((coupon) => (
                <div key={coupon.id} className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-md p-6 text-white">
                  <h3 className="font-bold text-xl mb-2">{coupon.name}</h3>
                  <p className="mb-3">{coupon.description}</p>
                  <div className="bg-white bg-opacity-20 rounded p-3 mb-3">
                    <code className="text-lg font-mono">{coupon.code}</code>
                  </div>
                  <div className="text-sm opacity-90">
                    <p>Discount: {coupon.discount_type === 'percentage' ? `${coupon.discount_value}%` : `$${coupon.discount_value}`}</p>
                    <p>Min. order: ${coupon.minimum_amount}</p>
                    <p>Valid until: {new Date(coupon.valid_until).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'realtime' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Real-time Activity Monitor</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="font-semibold text-lg mb-4">Live Database Changes</h3>
                {realtimeEvents.length === 0 ? (
                  <p className="text-gray-500">No real-time events yet. Try adding a product to see live updates!</p>
                ) : (
                  <div className="space-y-3">
                    {realtimeEvents.map((event, index) => (
                      <div key={index} className="border-l-4 border-green-500 pl-4 py-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-medium text-green-700">
                              {event.eventType?.toUpperCase()}
                            </span>
                            <span className="text-gray-600 ml-2">{event.table}</span>
                          </div>
                          <span className="text-sm text-gray-500">{event.timestamp}</span>
                        </div>
                        {event.new && (
                          <p className="text-sm text-gray-600 mt-1">
                            {event.new.name || 'Item updated'}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="font-semibold text-lg mb-4">Demo Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={addSampleProduct}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    🛍️ Add Random Product
                  </button>
                  <p className="text-sm text-gray-600">
                    Click the button above to add a new product and see real-time updates across all open browser tabs!
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                    <p className="text-sm text-yellow-800">
                      💡 <strong>Demo Tip:</strong> Open this page in multiple browser tabs and watch changes propagate in real-time!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Stats */}
      <div className="mt-12 bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">📊 Demo Database Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">{data.products.length}</div>
            <div className="text-sm text-gray-600">Products</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{data.categories.length}</div>
            <div className="text-sm text-gray-600">Categories</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-600">{data.reviews.length}</div>
            <div className="text-sm text-gray-600">Reviews</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">{data.blogPosts.length}</div>
            <div className="text-sm text-gray-600">Blog Posts</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-pink-600">{data.coupons.length}</div>
            <div className="text-sm text-gray-600">Coupons</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-600">{realtimeEvents.length}</div>
            <div className="text-sm text-gray-600">Live Events</div>
          </div>
        </div>
      </div>
    </div>
  )
}
