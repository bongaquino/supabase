#!/bin/bash

# Supabase Environment Setup Script
# Run this after getting your credentials from Supabase dashboard

echo "🚀 Supabase Sandbox Environment Setup"
echo "======================================"
echo

# Check if .env.local already exists
if [ -f ".env.local" ]; then
    echo "⚠️  .env.local already exists. Creating backup..."
    cp .env.local .env.local.backup
fi

echo "Please enter your Supabase credentials:"
echo

read -p "Project URL (https://your-project-ref.supabase.co): " SUPABASE_URL
read -p "Anon Key (eyJ...): " SUPABASE_ANON_KEY
read -s -p "Service Role Key (eyJ...): " SUPABASE_SERVICE_KEY
echo

# Create .env.local file
cat > .env.local << EOF
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=$SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=$SUPABASE_ANON_KEY

# Optional: For server-side operations
SUPABASE_SERVICE_ROLE_KEY=$SUPABASE_SERVICE_KEY

# Database URL (constructed from project URL)
DATABASE_URL=postgresql://postgres:[password]@db.${SUPABASE_URL#https://}.supabase.co:5432/postgres
EOF

echo
echo "✅ Environment file created successfully!"
echo "📝 Next steps:"
echo "   1. Run: npm run dev"
echo "   2. Open: http://localhost:3000"
echo "   3. Test authentication and database features"
echo

# Make script executable
chmod +x setup-env.sh
