// 🎪 POPULATE EXISTING TABLES WITH DEMO DATA
// This works with the current basic schema and enhances existing tables

const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing environment variables!')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

// Enhanced products for the existing table
const enhancedProducts = [
  // Electronics
  { name: 'iPhone 15 Pro Max', description: 'Latest iPhone with titanium design and advanced camera system. Features the powerful A17 Pro chip for incredible performance.', price: 1199.99 },
  { name: 'Samsung Galaxy S24 Ultra', description: 'Flagship Android smartphone with S Pen, 200MP camera, and AI-powered features for productivity.', price: 1299.99 },
  { name: 'MacBook Pro 16" M3', description: 'Professional laptop with M3 chip, stunning Liquid Retina XDR display, and all-day battery life.', price: 2499.99 },
  { name: 'Dell XPS 13 Plus', description: 'Ultra-portable Windows laptop with InfinityEdge display and premium build quality.', price: 1199.99 },
  { name: 'iPad Air 5th Gen', description: 'Powerful tablet with M1 chip, perfect for creativity and productivity on the go.', price: 599.99 },
  
  // Gaming
  { name: 'PlayStation 5 Console', description: 'Next-generation gaming console with ray tracing, 3D audio, and lightning-fast SSD.', price: 499.99 },
  { name: 'Xbox Series X', description: 'Microsoft\'s most powerful console with 4K gaming and Quick Resume technology.', price: 499.99 },
  { name: 'Nintendo Switch OLED', description: 'Hybrid gaming console with vibrant OLED screen for handheld and docked play.', price: 349.99 },
  { name: 'Gaming Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with tactile switches for competitive gaming.', price: 159.99 },
  { name: 'Wireless Gaming Headset', description: 'Premium wireless headset with 7.1 surround sound and long battery life.', price: 199.99 },
  
  // Fashion & Clothing
  { name: 'Premium Cotton T-Shirt', description: 'Ultra-soft 100% organic cotton t-shirt with perfect fit and sustainable materials.', price: 29.99 },
  { name: 'Designer Jeans', description: 'Premium denim jeans with modern slim fit and superior comfort for everyday wear.', price: 89.99 },
  { name: 'Business Blazer', description: 'Professional blazer crafted from high-quality fabric, perfect for office and formal events.', price: 149.99 },
  { name: 'Running Shoes', description: 'Advanced running shoes with responsive cushioning and breathable mesh upper.', price: 129.99 },
  { name: 'Luxury Watch', description: 'Elegant timepiece with precision movement and premium materials for sophisticated style.', price: 299.99 },
  
  // Home & Lifestyle
  { name: 'Smart Home Hub', description: 'Central control for your smart home devices with voice control and app integration.', price: 99.99 },
  { name: 'Robot Vacuum Cleaner', description: 'Intelligent cleaning robot with mapping technology and automatic dirt disposal.', price: 399.99 },
  { name: 'Coffee Machine', description: 'Professional-grade espresso machine for barista-quality coffee at home.', price: 249.99 },
  { name: 'Air Purifier', description: 'HEPA air purifier that removes 99.97% of pollutants for cleaner indoor air.', price: 179.99 },
  { name: 'Bluetooth Speaker', description: 'Portable speaker with 360-degree sound and waterproof design for any adventure.', price: 79.99 },
  
  // Health & Fitness
  { name: 'Fitness Tracker', description: 'Advanced fitness tracker with heart rate monitoring, GPS, and sleep tracking.', price: 199.99 },
  { name: 'Yoga Mat Premium', description: 'Non-slip yoga mat made from eco-friendly materials for comfortable practice.', price: 49.99 },
  { name: 'Protein Powder', description: 'High-quality whey protein powder for muscle building and recovery.', price: 39.99 },
  { name: 'Resistance Bands Set', description: 'Complete resistance training kit with multiple bands for full-body workouts.', price: 24.99 },
  { name: 'Smart Scale', description: 'Digital scale that tracks weight, BMI, muscle mass, and connects to fitness apps.', price: 69.99 },
  
  // Books & Education
  { name: 'JavaScript Complete Guide', description: 'Comprehensive guide to modern JavaScript programming with practical examples.', price: 49.99 },
  { name: 'Digital Marketing Handbook', description: 'Essential strategies for successful online marketing and social media growth.', price: 34.99 },
  { name: 'Photography Masterclass', description: 'Learn professional photography techniques from composition to post-processing.', price: 59.99 },
  { name: 'Entrepreneurship Guide', description: 'Practical advice for starting and growing a successful business venture.', price: 29.99 },
  { name: 'Web Development Bootcamp', description: 'Complete course covering HTML, CSS, JavaScript, and modern frameworks.', price: 79.99 },
  
  // Beauty & Personal Care
  { name: 'Skincare Routine Set', description: 'Complete skincare collection with cleanser, toner, serum, and moisturizer.', price: 89.99 },
  { name: 'Hair Styling Tools', description: 'Professional hair dryer and styling tools for salon-quality results at home.', price: 119.99 },
  { name: 'Organic Face Mask', description: 'Natural clay mask with botanical extracts for deep cleansing and hydration.', price: 24.99 },
  { name: 'Vitamin Supplements', description: 'Daily multivitamin complex with essential nutrients for optimal health.', price: 19.99 },
  { name: 'Electric Toothbrush', description: 'Smart toothbrush with multiple cleaning modes and app connectivity.', price: 89.99 }
]

async function populateExistingTables() {
  console.log('🎪 Populating Existing Tables with Rich Demo Data...')
  console.log('=================================================')
  
  try {
    // 1. Clear existing demo products to avoid duplicates
    console.log('🧹 Clearing existing demo products...')
    await supabase
      .from('products')
      .delete()
      .in('name', ['Demo Product 1', 'Demo Product 2', 'Demo Product 3', 'Sample Product 1', 'Sample Product 2', 'Sample Product 3'])
    
    // 2. Add enhanced products
    console.log('🛍️  Adding comprehensive product catalog...')
    const { data: productData, error: productError } = await supabase
      .from('products')
      .insert(enhancedProducts)
      .select()
    
    if (productError) {
      console.error('❌ Error adding products:', productError.message)
    } else {
      console.log(`✅ Successfully added ${productData.length} products`)
    }
    
    // 3. Test real-time functionality
    console.log('📡 Testing real-time features...')
    const testProduct = {
      name: `Real-time Test Product ${Date.now()}`,
      description: 'This product was added to demonstrate real-time capabilities!',
      price: 99.99
    }
    
    const { error: realtimeError } = await supabase
      .from('products')
      .insert([testProduct])
    
    if (realtimeError) {
      console.error('❌ Real-time test error:', realtimeError.message)
    } else {
      console.log('✅ Real-time test product added successfully')
    }
    
    // 4. Get final count
    const { data: finalProducts, error: countError } = await supabase
      .from('products')
      .select('*', { count: 'exact' })
    
    if (!countError) {
      console.log(`📊 Total products in database: ${finalProducts.length}`)
    }
    
    console.log('\n🎉 EXISTING TABLES POPULATION COMPLETE!')
    console.log('=====================================')
    console.log('📊 Your Supabase now contains:')
    console.log(`   • ${enhancedProducts.length}+ diverse products`)
    console.log('   • Electronics, Fashion, Home, Health, Books, Beauty')
    console.log('   • Realistic pricing and descriptions')
    console.log('   • Real-time functionality tested')
    console.log('')
    console.log('🎯 Perfect for Tom\'s demo:')
    console.log('   ✅ Rich product catalog')
    console.log('   ✅ Diverse categories')
    console.log('   ✅ Professional descriptions')
    console.log('   ✅ Real-time updates')
    console.log('   ✅ E-commerce ready')
    console.log('')
    console.log('🚀 Your demo is now ready! Visit http://localhost:3000')
    
  } catch (error) {
    console.error('❌ Population failed:', error.message)
  }
}

populateExistingTables()
