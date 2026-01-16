# Deployment Guide

## 🚀 Quick Deployment Options

### 1. Vercel (Recommended - Easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign in with GitHub
4. Click "New Project"
5. Import your repository
6. Vercel will auto-detect Vite and deploy
7. Your site will be live in minutes!

**Custom Domain**: You can add a custom domain in Vercel settings.

### 2. Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### 3. GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"homepage": "https://Adi-keshav.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/'
})
```

4. Deploy:
```bash
npm run deploy
```

### 4. Render

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Create new "Static Site"
4. Connect your repository
5. Build command: `npm run build`
6. Publish directory: `dist`

## 📝 Before Deployment Checklist

- [ ] Test locally: `npm run dev`
- [ ] Build successfully: `npm run build`
- [ ] Preview build: `npm run preview`
- [ ] Update project links in Projects.jsx (add actual GitHub/demo links)
- [ ] Add your actual profile photo (optional)
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Verify contact form works

## 🔧 Environment Variables

If you add backend features later, create `.env` file:
```
VITE_API_URL=your_api_url
VITE_EMAIL_SERVICE=your_email_service
```

## 📱 Testing

Test your portfolio on:
- Desktop (Chrome, Firefox, Safari)
- Mobile (iOS Safari, Chrome)
- Tablet
- Different screen sizes

## 🎯 Post-Deployment

1. Share your portfolio link on:
   - LinkedIn profile
   - GitHub profile README
   - Resume
   - Email signature

2. Monitor with:
   - Google Analytics (optional)
   - Vercel Analytics (built-in)

3. Keep updating:
   - Add new projects
   - Update skills
   - Add blog posts (future feature)

## 💡 Tips for Interviews

- Keep the URL short and professional
- Ensure fast loading times
- Make sure it's mobile-responsive
- Have a PDF resume ready to download
- Update regularly with new projects
