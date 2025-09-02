// Test Products Table
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

async function testProducts() {
  console.log('🛍️  Testing Products Table...')
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  
  const supabase = createClient(supabaseUrl, supabaseKey)
  
  try {
    // Test products table
    console.log('📦 Fetching products...')
    const { data, error } = await supabase
      .from('products')
      .select('*')
    
    if (error) {
      console.error('❌ Error:', error.message)
    } else {
      console.log('✅ Products table working!')
      console.log('📊 Found', data.length, 'products:')
      data.forEach(product => {
        console.log(`  - ${product.name}: $${product.price}`)
      })
    }
    
    // Test inserting a product
    console.log('\n➕ Testing product insertion...')
    const { data: newProduct, error: insertError } = await supabase
      .from('products')
      .insert([
        {
          name: 'Test Product',
          description: 'A test product added via API',
          price: 99.99
        }
      ])
      .select()
    
    if (insertError) {
      console.log('⚠️  Insert test:', insertError.message)
    } else {
      console.log('✅ Product insertion successful!')
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message)
  }
}

testProducts()
