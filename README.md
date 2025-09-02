# 🚗 WayPartner Service Center App

**Customer-facing vehicle service center management platform**

## 🎯 Overview

WayPartner Service Center App is a comprehensive, SEO-optimized web application designed for vehicle owners and service centers across India. The platform enables seamless service booking, fleet management, and rewards tracking through the innovative Green Coins system.

## ✨ Features

### 🏠 Landing & Registration
- **SEO-optimized landing page** with structured data
- **Service center registration** with multi-step verification
- **Mobile-responsive design** for all devices
- **PWA support** for Android/iOS installation

### 📱 Core Functionality
- **Service Booking System** - Book maintenance appointments
- **Fleet Management** - Manage multiple vehicles (2000+ 2-wheelers, 4000+ 4-wheelers)
- **Green Coins Program** - Earn 1 coin per kilometer driven
- **Vehicle Inspection** - Digital inspection checklists
- **Real-time Updates** - Live service status tracking

### 🌐 SEO & Performance
- **Google Analytics** integration for user behavior tracking
- **Search Console** verification and sitemap
- **Core Web Vitals** optimization
- **Structured data** for search engines
- **Open Graph** and Twitter Card meta tags

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account (for backend)

### Installation

```bash
# Clone the repository
git clone https://github.com/waypartner/service-center-app.git
cd service-center-app

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Analytics
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_GOOGLE_SEARCH_CONSOLE_VERIFICATION=your_verification_code

# WhatsApp Integration
VITE_WHATSAPP_TOKEN=your_whatsapp_token
VITE_WHATSAPP_PHONE_ID=your_phone_number_id
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Shadcn UI components
│   ├── HomePage.tsx    # Landing page
│   ├── Dashboard.tsx   # Main dashboard
│   ├── SlotBooking.tsx # Booking system
│   └── ...
├── styles/             # CSS and styling
├── types/              # TypeScript definitions
├── lib/                # Utilities and configurations
└── hooks/              # Custom React hooks

public/
├── manifest.json       # PWA manifest
├── robots.txt          # SEO robots file
├── sitemap.xml         # XML sitemap
└── sw.js              # Service worker
```

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Shadcn UI
- **Backend**: Supabase (Database, Auth, Storage)
- **Analytics**: Google Analytics 4, Search Console
- **Performance**: PWA, Service Workers, Caching
- **Deployment**: Vercel

## 📊 Key Metrics

- **6000+ Vehicles** managed across platform
- **45+ Service Centers** in network
- **1 Green Coin per KM** reward system
- **Cross-platform** Web, Android, iOS support

## 🎨 Design System

### Color Palette
- **Primary**: #088145 (WayPartner Green)
- **Secondary**: Gradient from #f5f5f5 to #e8f4f1
- **Accent**: #e9f7f0 (Light Green)

### Typography
- **Base Font Size**: 14px
- **Font Weight**: 400 (normal), 500 (medium), 600 (semibold)
- **Line Height**: 1.5 for readability

## 🚀 Deployment

### Production Build

```bash
# Create production build
npm run build

# Preview build locally
npm run preview

# Deploy to Vercel
npm run deploy
```

### Vercel Configuration

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install"
}
```

## 📈 SEO Features

- **Meta Tags**: Complete Open Graph and Twitter Card setup
- **Structured Data**: JSON-LD for organization and services
- **Sitemap**: Auto-generated XML sitemap
- **Robots.txt**: SEO-friendly crawling instructions
- **Performance**: Core Web Vitals optimization

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build  
npm run preview  # Preview production build
npm run test     # Run tests
npm run deploy   # Deploy to production
```

### Code Quality

- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting
- **Husky** for git hooks

## 📱 PWA Features

- **Offline Support**: Service worker caching
- **Install Prompt**: Add to home screen
- **Push Notifications**: Service reminders and updates
- **Background Sync**: Offline data synchronization

## 🔐 Security

- **Environment Variables**: Secure API key management
- **HTTPS Only**: Secure data transmission
- **Input Validation**: Client and server-side validation
- **CORS Protection**: Cross-origin request security

## 📞 Support

For technical support and questions:

- **Email**: support@waypartnerindia.com
- **Phone**: +91 40 1234 5678
- **Documentation**: [Internal Wiki](link-to-docs)

## 📄 License

© 2025 WayPartner India. All rights reserved.

---

**🚗 Built for India's Vehicle Service Industry | SEO-Optimized | Mobile-First | Production-Ready**