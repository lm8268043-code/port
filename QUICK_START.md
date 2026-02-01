# Quick Start Guide

Get up and running with the portfolio website in minutes!

## 🚀 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd project

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio!

## ✏️ Update Your Information (5 Minutes)

### Step 1: Personal Details
Open `/src/lib/data.ts` and update:

```typescript
export const personalInfo = {
  name: "Your Name Here",
  title: "Your Title",
  tagline: "Your tagline or elevator pitch",
  email: "your@email.com",
  phone: "+1234567890",
  location: "Your City, Country",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
};
```

### Step 2: About Section
Update your professional summary:

```typescript
export const aboutText = {
  summary: `Your professional summary here...`,
  highlights: [
    "Your first key highlight",
    "Your second key highlight",
    // Add more...
  ]
};
```

### Step 3: Skills
Add or modify your skills by category:

```typescript
export const skills = {
  "Languages": ["Python", "JavaScript", "..."],
  "Web Development": ["React.js", "Next.js", "..."],
  // Add more categories...
};
```

### Step 4: Projects
Update with your projects:

```typescript
export const projects = [
  {
    title: "Your Project Name",
    description: "What your project does...",
    tech: ["Tech1", "Tech2"],
    features: [
      "Feature 1",
      "Feature 2",
    ],
    link: "#", // or your project URL
    category: "AI/ML" // or "Full-Stack" or "Data Engineering"
  },
  // Add more projects...
];
```

### Step 5: Work Experience
Update your work history:

```typescript
export const experience = [
  {
    role: "Your Role",
    company: "Company Name",
    period: "Jan 2024 – Present",
    location: "City, Country or Remote",
    responsibilities: [
      "What you did",
      "Your achievements",
    ]
  },
  // Add more positions...
];
```

### Step 6: Education & Certifications
Update your education:

```typescript
export const education = {
  degree: "Your Degree",
  institution: "Your University",
  period: "Start – End or Present",
  location: "City, Country"
};
```

Add your certifications:

```typescript
export const certifications = [
  {
    name: "Certification Name",
    issuer: "Issuing Organization",
    category: "Category" // Cloud, AI/ML, Data, etc.
  },
  // Add more certifications...
];
```

## 🎨 Customize Colors (2 Minutes)

Edit `/src/app/globals.css`:

```css
@theme {
  --color-primary: #3b82f6;    /* Your primary color */
  --color-secondary: #8b5cf6;  /* Your secondary color */
  --color-accent: #f43f5e;     /* Your accent color */
}
```

## 🌐 Update URLs for Deployment

Before deploying, update these URLs in:

1. `/src/app/layout.tsx`:
```typescript
metadataBase: new URL('https://yourdomain.com'),
```

2. `/src/app/robots.ts`:
```typescript
sitemap: 'https://yourdomain.com/sitemap.xml',
```

3. `/public/robots.txt`:
```
Sitemap: https://yourdomain.com/sitemap.xml
```

## 📦 Build for Production

```bash
# Create optimized production build
npm run build

# Test production build locally
npm start
```

## 🚢 Deploy to Vercel

### Method 1: Vercel Dashboard
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

### Method 2: Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel
```

## 🔧 Common Tasks

### Add a New Section
1. Create component: `/src/components/YourSection.tsx`
2. Import in `/src/app/page.tsx`
3. Add to navigation in `Navbar.tsx`

### Change Font
Edit `/src/app/layout.tsx`:
```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({
  variable: "--font-your-font",
  subsets: ["latin"],
});
```

### Add Images
1. Place images in `/public/`
2. Use Next.js Image component:
```typescript
import Image from 'next/image';

<Image src="/your-image.jpg" alt="Description" width={500} height={300} />
```

### Update Favicon
Replace the icon generators in `/src/app/`:
- `icon.tsx` - Main favicon
- `apple-icon.tsx` - Apple touch icon
- `opengraph-image.tsx` - Social media preview

## 📱 Test Responsive Design

### Desktop
- Chrome DevTools (F12)
- Responsive mode (Ctrl+Shift+M)

### Mobile
- Test on real devices
- Use Chrome Remote Debugging
- Try different screen sizes

## ✅ Pre-Deployment Checklist

- [ ] Updated all personal information
- [ ] Tested on mobile devices
- [ ] Checked all links work
- [ ] Verified contact form
- [ ] Updated URLs for production
- [ ] Tested build: `npm run build`
- [ ] No linting errors: `npm run lint`
- [ ] Reviewed SEO metadata
- [ ] Added analytics (optional)

## 🆘 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Styles Not Updating
```bash
# Restart dev server
# Stop with Ctrl+C, then:
npm run dev
```

### TypeScript Errors
```bash
# Check for errors
npm run lint
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Vercel Deployment](https://vercel.com/docs)

## 🎉 You're Ready!

Your portfolio is now ready to showcase your amazing work to the world!

For detailed documentation, see:
- [README.md](./README.md) - Project overview
- [FEATURES.md](./FEATURES.md) - Complete feature list
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Development guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
