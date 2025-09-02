# 🚀 AWS Amplify Deployment Guide

## Step-by-Step AWS Amplify Setup for Supabase Sandbox

### 🎯 Why AWS Amplify?

- **Enterprise-grade hosting** with global CDN
- **Automatic CI/CD** from GitHub
- **Built-in SSL certificates** and custom domains
- **Branch-based deployments** for staging/production
- **Integrated with AWS ecosystem**
- **Free tier available** for demos and small projects

---

## 📋 Prerequisites

1. **AWS Account** - [Sign up for free](https://aws.amazon.com)
2. **GitHub Repository** - Your `bongaquino/supabase` repo
3. **Supabase Project** - With environment variables ready

---

## 🚀 Deployment Steps

### Step 1: Access AWS Amplify Console

1. **Login to AWS Console**: Go to [console.aws.amazon.com](https://console.aws.amazon.com)
2. **Search for Amplify**: Type "Amplify" in the services search
3. **Open Amplify Console**: Click on AWS Amplify service

### Step 2: Connect GitHub Repository

1. **Start Deployment**:
   - Click "Get Started" under "Deploy"
   - Select "GitHub" as repository service

2. **Authorize GitHub**:
   - Click "Connect to GitHub" 
   - Authorize AWS Amplify to access your repositories

3. **Select Repository**:
   - Choose `bongaquino/supabase` from the dropdown
   - Select `main` branch
   - Click "Next"

### Step 3: Configure Build Settings

1. **App Name**: `supabase-sandbox-demo`

2. **Build Settings** (Auto-detected for Next.js):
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
         - .next/cache/**/*
   ```

3. **Advanced Settings**:
   - Build image: Latest (Amazon Linux 2)
   - Live package updates: Enable

### Step 4: Environment Variables

**Add these environment variables**:

| Variable Name | Value | Description |
|---------------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project.supabase.co` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | Your Supabase anon/public key |

**⚠️ Security Note**: 
- Do NOT add `SUPABASE_SERVICE_ROLE_KEY` in production
- Only add `NEXT_PUBLIC_` prefixed variables for client-side access

### Step 5: Deploy and Test

1. **Deploy**: Click "Save and deploy"
2. **Monitor Build**: Watch the build process in real-time
3. **Test URL**: Once deployed, you'll get a URL like:
   ```
   https://main.d1234567890123.amplifyapp.com
   ```

---

## 🌟 Advanced Features

### Custom Domain Setup

1. **Domain Management**:
   - Go to App Settings → Domain management
   - Click "Add domain"

2. **Configure Domain**:
   - Enter your domain (e.g., `demo.yourdomain.com`)
   - AWS will automatically provision SSL certificate
   - Update your DNS records as instructed

3. **Subdomain Setup**:
   - Main branch → `demo.yourdomain.com`
   - Dev branch → `dev.demo.yourdomain.com`

### Branch-based Deployments

1. **Staging Environment**:
   - Create `staging` branch in GitHub
   - Amplify will auto-deploy to: `staging.d123.amplifyapp.com`

2. **Feature Branches**:
   - Any branch you connect gets its own deployment URL
   - Perfect for testing features before merging

### Performance Optimizations

**Already Included**:
- ✅ Global CloudFront CDN
- ✅ Automatic compression (Gzip/Brotli)
- ✅ Static asset caching
- ✅ Image optimization
- ✅ Edge locations worldwide

---

## 📊 Monitoring and Analytics

### Build Monitoring
- **Real-time logs**: Watch build process live
- **Build history**: Track all deployments
- **Error notifications**: Get alerted on build failures

### Performance Metrics
- **Page load times**: Monitor user experience
- **Traffic analytics**: See visitor patterns
- **Error tracking**: Identify and fix issues

---

## 🔒 Security Best Practices

### Environment Variables
```bash
# ✅ Safe for client-side (prefixed with NEXT_PUBLIC_)
NEXT_PUBLIC_SUPABASE_URL=https://xyz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# ❌ Never expose in client-side
SUPABASE_SERVICE_ROLE_KEY=eyJ... # Keep this server-side only
```

### Access Control
- **IAM Roles**: Use AWS IAM for team access control
- **Branch Protection**: Protect main branch in GitHub
- **Environment Separation**: Use different Supabase projects for prod/staging

---

## 💰 Cost Estimation

### AWS Amplify Pricing (as of 2024)

**Free Tier (Great for demos)**:
- ✅ 1,000 build minutes per month
- ✅ 15 GB served per month
- ✅ 5 GB storage
- ✅ SSL certificates included

**Beyond Free Tier**:
- Build minutes: $0.01 per minute
- Data transfer: $0.15 per GB
- Storage: $0.023 per GB/month

**Estimated Cost for Demo**:
- **Small demo**: $0-5/month
- **Medium traffic**: $10-20/month
- **High traffic**: $50+/month

---

## 🎯 Perfect for Tom's Demo

### Why AWS Amplify is Ideal:

1. **Professional URL**: `https://supabase-demo.amplifyapp.com`
2. **Enterprise Platform**: Shows you know AWS ecosystem
3. **Scalable**: Can handle traffic spikes during demos
4. **Fast Global Access**: CDN ensures fast loading worldwide
5. **SSL Security**: HTTPS by default
6. **Custom Domain**: Professional branding option

### Demo Talking Points:

- ✅ "Deployed on AWS Amplify for enterprise-grade hosting"
- ✅ "Global CDN ensures fast access from anywhere"
- ✅ "Automatic CI/CD pipeline from GitHub"
- ✅ "SSL security and custom domain ready"
- ✅ "Integrated with AWS ecosystem for future scaling"

---

## 🚨 Troubleshooting

### Common Build Issues

1. **Environment Variables Missing**:
   ```
   Error: Missing NEXT_PUBLIC_SUPABASE_URL
   ```
   **Fix**: Add environment variables in Amplify console

2. **Build Timeout**:
   ```
   Build exceeded time limit
   ```
   **Fix**: Optimize dependencies or increase build timeout

3. **Memory Issues**:
   ```
   JavaScript heap out of memory
   ```
   **Fix**: Reduce bundle size or increase memory in build settings

### Quick Fixes

```bash
# Clear Next.js cache
rm -rf .next

# Update dependencies
npm update

# Verify build locally
npm run build
npm start
```

---

## 📞 AWS Amplify Support

- **Documentation**: [AWS Amplify Docs](https://docs.amplify.aws)
- **Community**: [AWS Amplify Discord](https://discord.gg/amplify)
- **Support**: AWS Support (if you have support plan)
- **Pricing**: [AWS Amplify Pricing](https://aws.amazon.com/amplify/pricing/)

---

**🎉 Your Supabase sandbox will be live on AWS Amplify, ready to impress Tom with enterprise-grade hosting!**
