// Database Setup Script
// This script will execute the SQL setup commands via Supabase API

const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

async function setupDatabase() {
  console.log('🗄️  Setting up Supabase Database...')
  console.log('===================================')
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  
  if (!supabaseUrl || !serviceKey) {
    console.error('❌ Missing environment variables!')
    process.exit(1)
  }
  
  // Create Supabase client with service role key for admin operations
  const supabase = createClient(supabaseUrl, serviceKey)
  
  try {
    console.log('📝 Creating profiles table...')
    const { error: profilesError } = await supabase.rpc('sql', {
      query: `
        CREATE TABLE IF NOT EXISTS profiles (
          id UUID REFERENCES auth.users(id) PRIMARY KEY,
          email TEXT,
          full_name TEXT,
          avatar_url TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    })
    
    if (profilesError && !profilesError.message.includes('already exists')) {
      console.error('❌ Error creating profiles table:', profilesError.message)
    } else {
      console.log('✅ Profiles table ready')
    }
    
    console.log('📦 Creating products table...')
    const { error: productsError } = await supabase.rpc('sql', {
      query: `
        CREATE TABLE IF NOT EXISTS products (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          name TEXT NOT NULL,
          description TEXT,
          price DECIMAL(10,2) NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          user_id UUID REFERENCES auth.users(id)
        );
      `
    })
    
    if (productsError && !productsError.message.includes('already exists')) {
      console.error('❌ Error creating products table:', productsError.message)
    } else {
      console.log('✅ Products table ready')
    }
    
    console.log('🔒 Setting up Row Level Security...')
    await supabase.rpc('sql', {
      query: `
        ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
        ALTER TABLE products ENABLE ROW LEVEL SECURITY;
      `
    })
    
    console.log('🛡️  Creating security policies...')
    await supabase.rpc('sql', {
      query: `
        DROP POLICY IF EXISTS "Anyone can view products" ON products;
        CREATE POLICY "Anyone can view products" ON products FOR SELECT USING (true);
        
        DROP POLICY IF EXISTS "Authenticated users can insert products" ON products;
        CREATE POLICY "Authenticated users can insert products" ON products 
        FOR INSERT WITH CHECK (auth.role() = 'authenticated');
      `
    })
    
    console.log('📊 Adding sample data...')
    const { error: sampleError } = await supabase
      .from('products')
      .upsert([
        { name: 'Demo Product 1', description: 'First demo product', price: 29.99 },
        { name: 'Demo Product 2', description: 'Second demo product', price: 49.99 },
        { name: 'Demo Product 3', description: 'Third demo product', price: 19.99 }
      ], { onConflict: 'name' })
    
    if (sampleError) {
      console.log('⚠️  Sample data note:', sampleError.message)
    } else {
      console.log('✅ Sample data added')
    }
    
    console.log('\n🎉 Database setup completed!')
    console.log('🚀 Ready to test the full application')
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message)
    process.exit(1)
  }
}

setupDatabase()
