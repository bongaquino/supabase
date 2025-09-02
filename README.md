# 🎪 Supabase Sandbox - Complete Backend Solution

**By: [Bong Aquino](https://github.com/bongaquino)**

A comprehensive demonstration of Supabase's full-stack capabilities featuring authentication, real-time database operations, and a professional e-commerce-style product catalog.

> **Developer**: Bong Aquino  
> **GitHub**: [@bongaquino](https://github.com/bongaquino)  
> **Project**: Enterprise-grade backend solution showcase

![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

## 🚀 Live Demo

**URL:** [Live Demo](https://github.com/bongaquino/supabase)  
**Developer:** Bong Aquino

**Demo Features:**
- 61+ premium products with realistic data
- Real-time database updates
- Professional authentication system
- Responsive, modern UI design
- Enterprise-scale demonstration

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Demo Data](#-demo-data)
- [Project Structure](#-project-structure)
- [Environment Setup](#-environment-setup)
- [Usage](#-usage)
- [API Reference](#-api-reference)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

## ✨ Features

### 🔐 Authentication System
- **Email/Password Authentication** - Secure user registration and login
- **Session Management** - Persistent user sessions with automatic refresh
- **Protected Routes** - Role-based access control
- **User Profiles** - Comprehensive user management

### 🗄️ Database Operations
- **PostgreSQL Database** - Robust relational database with Supabase
- **Real-time Subscriptions** - Live data updates across all connected clients
- **Row Level Security (RLS)** - Fine-grained access control
- **CRUD Operations** - Complete Create, Read, Update, Delete functionality

### 🛍️ Product Catalog
- **61+ Premium Products** - Realistic e-commerce product data
- **Multiple Categories** - Electronics, Gaming, Fashion, Home, Beauty, Education
- **Price Range** - $39.99 to $3,899.99 for realistic demonstrations
- **Search & Filter** - Dynamic product search and filtering
- **Professional Descriptions** - Real-world product information

### 📡 Real-time Features
- **Live Updates** - Instant data synchronization across browser tabs
- **Real-time Activity Monitor** - Visual feedback for database changes
- **WebSocket Connections** - Persistent real-time connections
- **Event Tracking** - Comprehensive activity logging

### 🎨 Modern UI/UX
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Tailwind CSS** - Modern, utility-first CSS framework
- **Professional Interface** - Clean, intuitive user experience
- **Interactive Components** - Smooth animations and transitions

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR and SSG capabilities
- **React 18** - Modern React with hooks and concurrent features
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript features

### Backend
- **Supabase** - Open-source Firebase alternative
- **PostgreSQL** - Advanced relational database
- **Row Level Security** - Database-level security policies
- **Real-time Engine** - WebSocket-based real-time updates

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing and optimization
- **Git** - Version control
- **npm** - Package management

## 🚀 Quick Start

### Prerequisites

#### System Requirements
- **Operating System**: macOS, Windows 10+, or Linux
- **Node.js**: Version 16.0 or higher ([Download here](https://nodejs.org))
- **npm**: Version 7+ (comes with Node.js) or **Yarn** 1.22+
- **Git**: For version control ([Download here](https://git-scm.com))
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (latest versions)

#### Development Environment
- **Code Editor**: VS Code, WebStorm, or your preferred editor
- **Terminal/Command Line**: bash, zsh, or PowerShell
- **Memory**: At least 4GB RAM (8GB+ recommended for smooth development)
- **Storage**: ~500MB for project dependencies

#### Required Accounts & Services
- **GitHub Account**: For repository access ([Sign up here](https://github.com))
- **Supabase Account**: For backend services ([Sign up here](https://supabase.com))
- **AWS Account** (Optional): For Amplify deployment ([Sign up here](https://aws.amazon.com))

#### Local Development Tools (Recommended)
- **NVM** (Node Version Manager): For managing Node.js versions
  ```bash
  # macOS/Linux
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
  
  # Windows
  # Download from: https://github.com/coreybutler/nvm-windows
  ```
- **GitHub CLI** (Optional): For repository management
  ```bash
  # macOS
  brew install gh
  
  # Windows
  winget install GitHub.cli
  ```

#### Browser Extensions (Optional but Helpful)
- **React Developer Tools**: For debugging React components
- **Redux DevTools**: If using Redux for state management
- **JSON Viewer**: For API response formatting

### 1. Clone the Repository
```bash
git clone https://github.com/bongaquino/supabase.git
cd supabase
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your Supabase credentials
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 4. Database Setup
1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run the setup script from `SQL_SETUP.sql`

### 5. Populate Demo Data
```bash
# Populate with 61+ premium products
node populate-with-service-key.js
```

### 6. Start Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application!

## 🛠️ Local Development Troubleshooting

### Common Setup Issues

#### Node.js Version Issues
```bash
# Check your Node.js version
node --version

# If version is below 16.0, update Node.js
# Using NVM (recommended):
nvm install 18
nvm use 18

# Or download from nodejs.org
```

#### npm Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Alternative: Use Yarn
npm install -g yarn
yarn install
```

#### Environment Variables Not Loading
```bash
# Verify .env.local exists and has correct values
cat .env.local

# Restart development server after changes
npm run dev
```

#### Port 3000 Already in Use
```bash
# Find process using port 3000
lsof -ti :3000

# Kill the process (replace PID with actual number)
kill -9 PID

# Or use different port
npm run dev -- -p 3001
```

#### Supabase Connection Issues
1. **Check Environment Variables**: Ensure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct
2. **Verify Supabase Project**: Make sure your Supabase project is active
3. **Test Connection**: Run `node test-connection.js` to verify connectivity
4. **Check Network**: Ensure no firewall blocking Supabase endpoints

### Performance Optimization for Older Machines

#### For 2016 MacBook or Similar
```bash
# Reduce memory usage during build
export NODE_OPTIONS="--max-old-space-size=4096"

# Use npm instead of yarn (lighter)
npm install

# Close other applications during development
# Disable unused browser extensions
```

#### Development Server Options
```bash
# Faster refresh (disable some features)
npm run dev -- --fast-refresh

# Reduce bundle size in development
npm run dev -- --experimental-build-cache
```

### Local Testing Checklist

Before demonstrating to others, verify these work locally:

#### ✅ **Basic Functionality**
- [ ] **Server Starts**: `npm run dev` runs without errors
- [ ] **Homepage Loads**: http://localhost:3000 displays correctly
- [ ] **Demo Page**: http://localhost:3000/demo shows product catalog
- [ ] **Authentication**: User can register/login successfully

#### ✅ **Supabase Integration**
- [ ] **Connection Test**: `node test-connection.js` passes
- [ ] **Products Load**: 61+ products display in demo page
- [ ] **Real-time Works**: Adding products shows live updates
- [ ] **Search Function**: Product search filters correctly

#### ✅ **Performance & UX**
- [ ] **Fast Loading**: Pages load within 2-3 seconds
- [ ] **Responsive Design**: Works on desktop, tablet, mobile
- [ ] **No Console Errors**: Browser console shows no red errors
- [ ] **Smooth Interactions**: Buttons and forms respond quickly

#### ✅ **Data Verification**
```bash
# Quick data check
node test-products.js

# Expected output: 61 products listed
# No connection errors
```

#### ✅ **Build Test** (Optional but Recommended)
```bash
# Test production build
npm run build
npm start

# Verify production version works at http://localhost:3000
```

## 📊 Demo Data

The project includes **61+ realistic products** across multiple categories:

### Categories Include:
- **📱 Electronics** - iPhones, iPads, Laptops, Smart Devices
- **🎮 Gaming** - Consoles, Accessories, Gaming Gear
- **⌚ Wearables** - Smartwatches, Fitness Trackers
- **🎧 Audio** - Headphones, Speakers, Audio Equipment
- **📷 Photography** - Cameras, Drones, Content Creation Tools
- **👕 Fashion** - Clothing, Accessories, Luxury Items
- **💪 Fitness** - Exercise Equipment, Health Devices
- **🏠 Home & Kitchen** - Appliances, Smart Home Devices
- **📚 Education** - Programming Courses, Business Books
- **💄 Beauty** - Skincare, Personal Care Products

### Price Distribution:
- **Budget Items:** $39.99 - $99.99
- **Mid-range:** $100 - $499.99
- **Premium:** $500 - $999.99
- **Luxury:** $1,000 - $3,899.99

## 📁 Project Structure

```
supabase-sandbox/
├── src/
│   ├── components/           # React components
│   │   ├── AuthForm.js      # Authentication form
│   │   ├── Dashboard.js     # User dashboard
│   │   └── SimpleDemo.js    # Main demo component
│   ├── hooks/               # Custom React hooks
│   │   └── useAuth.js       # Authentication hook
│   ├── pages/               # Next.js pages
│   │   ├── _app.js          # App wrapper
│   │   ├── index.js         # Home page
│   │   └── demo.js          # Demo page
│   ├── styles/              # CSS styles
│   │   └── globals.css      # Global styles
│   └── utils/               # Utility functions
│       ├── supabase.js      # Supabase client
│       └── database.js      # Database operations
├── scripts/                 # Utility scripts
│   ├── populate-with-service-key.js  # Data population
│   ├── test-connection.js   # Connection testing
│   └── setup-env.sh         # Environment setup
├── docs/                    # Documentation
│   ├── SETUP_GUIDE.md       # Quick setup guide
│   ├── COLLABORATION_NOTES.md # Project collaboration notes
│   └── SQL_SETUP.sql        # Database schema
├── .env.example            # Environment template
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── next.config.js          # Next.js configuration
└── README.md              # This file
```

## 🔧 Environment Setup

### Required Environment Variables

Create a `.env.local` file with:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Service Role Key (for admin operations)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# Optional: Database URL
DATABASE_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres
```

### Getting Supabase Credentials

1. **Create Project**: Go to [supabase.com](https://supabase.com) and create a new project
2. **Get URL**: Found in Settings → API → Project URL
3. **Get Keys**: Found in Settings → API → Project API keys
4. **Service Role**: Use for admin operations (keep secure!)

## 💻 Usage

### Authentication
```javascript
import { useAuth } from '../hooks/useAuth'

function MyComponent() {
  const { user, signIn, signOut, loading } = useAuth()
  
  // Use authentication state and methods
}
```

### Database Operations
```javascript
import { supabase } from '../utils/supabase'

// Fetch products
const { data, error } = await supabase
  .from('products')
  .select('*')
  .order('created_at', { ascending: false })

// Real-time subscription
supabase
  .channel('products')
  .on('postgres_changes', { 
    event: '*', 
    schema: 'public', 
    table: 'products' 
  }, (payload) => {
    console.log('Change received!', payload)
  })
  .subscribe()
```

### Adding New Products
```javascript
const newProduct = {
  name: 'Amazing Product',
  description: 'Product description',
  price: 99.99
}

const { data, error } = await supabase
  .from('products')
  .insert([newProduct])
  .select()
```

## 📡 API Reference

### Supabase Client Methods

#### Authentication
- `supabase.auth.signUp(credentials)` - User registration
- `supabase.auth.signInWithPassword(credentials)` - User login
- `supabase.auth.signOut()` - User logout
- `supabase.auth.getSession()` - Get current session

#### Database
- `supabase.from('table').select()` - Query data
- `supabase.from('table').insert(data)` - Insert data
- `supabase.from('table').update(data)` - Update data
- `supabase.from('table').delete()` - Delete data

#### Real-time
- `supabase.channel(name).on(event, callback)` - Subscribe to changes
- `supabase.channel(name).subscribe()` - Activate subscription

## 🚀 Deployment

### Deploy to AWS Amplify (Recommended)

1. **Push to GitHub** (if not already done):
```bash
git add .
git commit -m "Deploy to AWS Amplify"
git push origin main
```

2. **Connect AWS Amplify**:
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "Get Started" under "Deploy"
   - Choose "GitHub" as your repository service
   - Connect your GitHub account and select `bongaquino/supabase`
   - Choose the `main` branch

3. **Build Settings**:
   AWS Amplify will auto-detect Next.js. Verify the build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

4. **Environment Variables in AWS Amplify**:
   - Go to App Settings → Environment variables
   - Add the following variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
   - ⚠️ **Security**: Do NOT add `SUPABASE_SERVICE_ROLE_KEY` in production

5. **Deploy**:
   - Click "Save and deploy"
   - AWS Amplify will build and deploy your app
   - You'll get a live URL like: `https://main.d123abc456.amplifyapp.com`

### Advanced AWS Amplify Features

#### Custom Domain (Optional)
1. **Add Custom Domain**:
   - Go to App Settings → Domain management
   - Add your custom domain (e.g., `supabase-demo.yourdomain.com`)
   - AWS will provide SSL certificate automatically

#### Branch Deployments
- **Feature Branches**: Connect different branches for staging environments
- **Preview Deployments**: Automatic deployments for pull requests
- **Production/Staging**: Separate environments for development workflow

#### Performance Optimization
- **Global CDN**: Built-in CloudFront distribution
- **Caching**: Automatic static asset caching
- **Compression**: Gzip compression enabled by default

### Alternative: Deploy to Vercel

1. **Connect Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables
   - Deploy!

### Alternative: Deploy to Netlify

1. **Build the project**:
```bash
npm run build
```

2. **Deploy**:
   - Connect your GitHub repository
   - Add environment variables in site settings

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Use meaningful commit messages
- Follow existing code style
- Add comments for complex logic
- Test new features thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Supabase Team** - For the amazing backend-as-a-service platform
- **Next.js Team** - For the excellent React framework
- **Tailwind CSS** - For the utility-first CSS framework
- **AWS Amplify** - For enterprise-grade hosting and deployment platform
- **GitHub** - For version control and collaboration platform

## 📞 Support

- **Documentation**: [Supabase Docs](https://supabase.com/docs)
- **Community**: [Supabase Discord](https://discord.supabase.com)
- **Issues**: [GitHub Issues](https://github.com/bongaquino/supabase/issues)
- **Developer**: [Bong Aquino](https://github.com/bongaquino)

## 🗺️ Roadmap

### Upcoming Features
- [ ] User profiles and avatars
- [ ] Shopping cart functionality
- [ ] Order management system
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] File upload support
- [ ] Advanced search filters
- [ ] Product categories management
- [ ] Inventory tracking

---

**Made with ❤️ by [Bong Aquino](https://github.com/bongaquino) | Powered by Supabase**

> *This project demonstrates the power of modern full-stack development with Supabase, showcasing how quickly you can build enterprise-grade applications with authentication, real-time features, and scalable database operations.*