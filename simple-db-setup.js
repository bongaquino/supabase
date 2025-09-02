// Simple Database Setup for Testing
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

async function simpleSetup() {
  console.log('🗄️  Simple Database Setup...')
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  
  const supabase = createClient(supabaseUrl, supabaseKey)
  
  // Test if we can access products table
  console.log('📦 Testing products table access...')
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .limit(1)
  
  if (error) {
    console.log('⚠️  Products table needs setup. Error:', error.message)
    console.log('\n📝 Please run this SQL in your Supabase SQL Editor:')
    console.log(`
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id)
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products" ON products FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert products" ON products FOR INSERT WITH CHECK (auth.role() = 'authenticated');

INSERT INTO products (name, description, price) VALUES 
  ('Demo Product 1', 'First demo product for testing', 29.99),
  ('Demo Product 2', 'Second demo product for testing', 49.99),
  ('Demo Product 3', 'Third demo product for testing', 19.99);
    `)
  } else {
    console.log('✅ Products table is accessible')
    console.log('📦 Current products:', data?.length || 0)
  }
}

simpleSetup()
