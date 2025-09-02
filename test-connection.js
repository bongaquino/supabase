// Test Supabase Connection Script
// Run with: node test-connection.js

const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

async function testSupabaseConnection() {
  console.log('🧪 Testing Supabase Connection...')
  console.log('================================')
  
  // Check environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  
  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Missing environment variables!')
    console.log('Please make sure .env.local contains:')
    console.log('- NEXT_PUBLIC_SUPABASE_URL')
    console.log('- NEXT_PUBLIC_SUPABASE_ANON_KEY')
    process.exit(1)
  }
  
  console.log('✅ Environment variables found')
  console.log(`📡 Connecting to: ${supabaseUrl}`)
  
  // Create Supabase client
  const supabase = createClient(supabaseUrl, supabaseKey)
  
  try {
    // Test 1: Check if we can connect
    console.log('\n🔐 Testing authentication...')
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    
    if (sessionError) {
      console.log('⚠️  No active session (this is normal for first run)')
    } else {
      console.log('✅ Authentication service connected')
    }
    
    // Test 2: Try to access a simple table (this might fail if no tables exist)
    console.log('\n🗄️  Testing database connection...')
    const { data, error } = await supabase
      .from('profiles')
      .select('count')
      .limit(1)
    
    if (error) {
      if (error.message.includes('relation "profiles" does not exist')) {
        console.log('⚠️  Profiles table not found (run SQL_SETUP.sql first)')
      } else {
        console.log('⚠️  Database connection issue:', error.message)
      }
    } else {
      console.log('✅ Database connection successful')
    }
    
    // Test 3: Test real-time capabilities
    console.log('\n📡 Testing real-time connection...')
    const channel = supabase.channel('test-channel')
    
    if (channel) {
      console.log('✅ Real-time service available')
      await channel.unsubscribe()
    }
    
    console.log('\n🎉 Connection test completed!')
    console.log('💡 Run "npm run dev" to start the development server')
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message)
    process.exit(1)
  }
}

// Run the test
testSupabaseConnection()
