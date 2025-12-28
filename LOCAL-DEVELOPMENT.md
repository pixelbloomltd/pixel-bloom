# Pixel Bloom - Local Development Setup

## ✅ What's Included

This is your complete Pixel Bloom project with ALL features:

- ✅ Updated Footer with BLOOM Framework messaging
- ✅ Correct contact information (Ghana)
- ✅ All components working
- ✅ Clean CSS (no broken patches)
- ✅ Original working design

## 🚀 Quick Start

### 1. Extract the Project

```bash
cd ~/Downloads
tar -xzf pixel-bloom-local-dev.tar.gz
cd pixel-bloom-local
```

### 2. Install Dependencies

```bash
pnpm install
```

If you don't have pnpm:
```bash
npm install -g pnpm
pnpm install
```

### 3. Start Development Server

```bash
pnpm dev
```

The site will be available at: **http://localhost:5000**

---

## 📁 Project Structure

```
pixel-bloom-local/
├── client/              # Frontend React app
│   ├── src/
│   │   ├── components/  # All React components
│   │   ├── pages/       # Page components
│   │   └── index.css    # Global styles
├── server/              # Backend API
├── shared/              # Shared types/utilities
├── package.json         # Dependencies
└── vite.config.ts       # Vite configuration
```

---

## 🎨 Key Features

### Footer (Already Updated!)
- **About:** "We create brands that don't compete—they get chosen..."
- **Email:** info@pixelbloomltd.com
- **Phone:** +233 (0) 50 695 6992
- **Address:** K. Asente Avenue, Westland, Accra

### Components
- Navigation with logo
- Hero sections (SplitHero)
- Services grid
- Project gallery
- Contact form
- Newsletter signup
- Audio player

---

## 🛠️ Development Commands

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run database migrations
pnpm db:push

# Generate database types
pnpm db:generate
```

---

## 📱 Testing

- **Desktop:** http://localhost:5000
- **Mobile:** Use your computer's IP address (e.g., http://192.168.1.x:5000)

---

## 🚀 Deploy to Fly.io (When Ready)

```bash
flyctl launch --name pixel-bloom
flyctl deploy --remote-only
```

---

## ✅ Everything is Ready!

Your local development environment has:
- All features working
- Updated Footer
- Correct contact info
- Clean code (no broken patches)

**Just run `pnpm install` and `pnpm dev` to start developing!** 🎉
