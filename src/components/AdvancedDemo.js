import { useState, useEffect } from 'react'
import { supabase } from '../utils/supabase'

export default function AdvancedDemo() {
  const [products, setProducts] = useState([])
  const [newProduct, setNewProduct] = useState({ name: '', price: '' })
  const [loading, setLoading] = useState(false)
  const [realtimeData, setRealtimeData] = useState([])

  // Sample product operations
  useEffect(() => {
    fetchProducts()
    
    // Set up real-time subscription
    const subscription = supabase
      .channel('products-channel')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'products' },
        (payload) => {
          console.log('Real-time change:', payload)
          setRealtimeData(prev => [...prev, payload])
          fetchProducts() // Refresh data
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      console.error('Error fetching products:', error.message)
    }
  }

  const addProduct = async (e) => {
    e.preventDefault()
    if (!newProduct.name || !newProduct.price) return

    setLoading(true)
    try {
      const { error } = await supabase
        .from('products')
        .insert([
          {
            name: newProduct.name,
            price: parseFloat(newProduct.price),
            created_at: new Date().toISOString()
          }
        ])

      if (error) throw error
      
      setNewProduct({ name: '', price: '' })
      // fetchProducts() // Not needed due to real-time subscription
    } catch (error) {
      console.error('Error adding product:', error.message)
    } finally {
      setLoading(false)
    }
  }

  const deleteProduct = async (id) => {
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)

      if (error) throw error
      // fetchProducts() // Not needed due to real-time subscription
    } catch (error) {
      console.error('Error deleting product:', error.message)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Advanced Supabase Demo</h2>
      
      {/* Add Product Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Add New Product</h3>
        <form onSubmit={addProduct} className="flex gap-4">
          <input
            type="text"
            placeholder="Product name"
            value={newProduct.name}
            onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
            className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Adding...' : 'Add Product'}
          </button>
        </form>
      </div>

      {/* Products List */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Products ({products.length})</h3>
        {products.length === 0 ? (
          <p className="text-gray-500">No products yet. Add one above!</p>
        ) : (
          <div className="space-y-3">
            {products.map((product) => (
              <div key={product.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                <div>
                  <h4 className="font-medium">{product.name}</h4>
                  <p className="text-gray-600">${product.price}</p>
                </div>
                <button
                  onClick={() => deleteProduct(product.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Real-time Activity */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Real-time Activity</h3>
        {realtimeData.length === 0 ? (
          <p className="text-gray-500">No real-time events yet. Try adding or deleting products!</p>
        ) : (
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {realtimeData.slice(-5).reverse().map((event, index) => (
              <div key={index} className="text-sm bg-green-50 p-2 rounded">
                <span className="font-medium text-green-800">
                  {event.eventType?.toUpperCase()}
                </span>
                <span className="text-green-600 ml-2">
                  {event.new?.name || event.old?.name || 'Product'}
                </span>
                <span className="text-gray-500 ml-2">
                  {new Date().toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Demo Instructions */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">Demo Instructions:</h4>
        <ul className="text-blue-700 text-sm space-y-1">
          <li>• Add products using the form above</li>
          <li>• Open this page in multiple tabs to see real-time updates</li>
          <li>• Delete products to see real-time deletion events</li>
          <li>• Check the browser console for detailed real-time logs</li>
        </ul>
      </div>

      {/* Setup Note */}
      <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
        <h4 className="font-semibold text-yellow-800 mb-2">Setup Required:</h4>
        <p className="text-yellow-700 text-sm">
          This demo requires a 'products' table in your Supabase database. 
          Run the SQL commands in the README to create the necessary table structure.
        </p>
      </div>
    </div>
  )
}
