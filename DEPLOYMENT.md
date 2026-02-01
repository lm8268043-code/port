# Deployment Guide

This guide will help you deploy the Bhumika Tewari portfolio website to Vercel.

## Quick Deploy to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Click the "Deploy with Vercel" button
2. Import your repository
3. Vercel will automatically detect Next.js and configure settings
4. Click "Deploy"

### Option 2: Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts to deploy

### Option 3: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure project settings (Vercel auto-detects Next.js)
6. Click "Deploy"

## Environment Variables

This project doesn't require any environment variables for basic deployment. However, if you add features that need them (like contact forms with email services), you can add them in:

- Vercel Dashboard → Project → Settings → Environment Variables

## Custom Domain

To use a custom domain:

1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add your custom domain
3. Update your domain's DNS records as instructed by Vercel

## Build Settings

Vercel automatically detects the following from `package.json`:

- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`
- **Development Command**: `npm run dev`

## Post-Deployment Checklist

- [ ] Verify all sections load correctly
- [ ] Test mobile responsiveness on real devices
- [ ] Check SEO metadata in browser dev tools
- [ ] Test contact form functionality
- [ ] Verify social media links work
- [ ] Check page load speed with Lighthouse
- [ ] Test accessibility with screen readers
- [ ] Verify favicon and icons display correctly

## Performance Optimization

The portfolio is already optimized with:

- ✅ Static page generation
- ✅ Optimized images (if using next/image)
- ✅ Code splitting
- ✅ Minified CSS and JS
- ✅ Font optimization
- ✅ Tailwind CSS purging

## Monitoring

After deployment, monitor your site using:

- Vercel Analytics (built-in)
- Google Search Console (for SEO)
- Google Analytics (if configured)

## Troubleshooting

### Build Fails

1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in `package.json`
3. Verify Node.js version compatibility

### 404 Errors

- Clear Vercel cache and redeploy
- Check file paths are correct
- Verify all imports use correct casing

### Slow Loading

- Use Lighthouse to identify bottlenecks
- Optimize images
- Check for large dependencies

## Updating the Site

To update content:

1. Edit `/src/lib/data.ts` with new information
2. Commit and push changes
3. Vercel automatically rebuilds and deploys

## Support

For deployment issues:
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
