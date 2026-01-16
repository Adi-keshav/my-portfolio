# Customization Guide

## 🎨 Easy Customizations

### 1. Change Color Scheme

Edit `src/App.css` - Change these CSS variables:

```css
:root {
  --primary-color: #2563eb;      /* Main blue color */
  --secondary-color: #1e40af;    /* Darker blue */
  --accent: #3b82f6;             /* Light blue accent */
}
```

**Popular Color Schemes:**
- **Purple**: `#7c3aed`, `#6d28d9`, `#8b5cf6`
- **Green**: `#059669`, `#047857`, `#10b981`
- **Orange**: `#ea580c`, `#c2410c`, `#f97316`
- **Pink**: `#db2777`, `#be185d`, `#ec4899`

### 2. Add Your Photo

Replace the code animation in `src/pages/Home.jsx`:

```jsx
<div className="image-placeholder">
  <img src="/path-to-your-photo.jpg" alt="Aditya Patil" />
</div>
```

Add this CSS to `src/pages/Home.css`:

```css
.image-placeholder img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}
```

### 3. Update Projects

Edit `src/pages/Projects.jsx` - Add your actual projects:

```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    status: 'Completed', // or 'In Progress'
    role: 'Your Role',
    client: 'Client Name', // optional
    description: 'Project description...',
    features: [
      'Feature 1',
      'Feature 2',
    ],
    technologies: ['React', 'Node.js'],
    github: 'https://github.com/username/repo',
    demo: 'https://your-demo-link.com'
  }
];
```

### 4. Add More Skills

Edit `src/pages/About.jsx`:

```javascript
const skills = {
  frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
  backend: ['Node.js', 'Express.js', 'Python', 'Django'],
  database: ['MongoDB', 'PostgreSQL', 'MySQL'],
  tools: ['Git', 'Docker', 'AWS', 'VS Code']
};
```

### 5. Add Resume Download

In `src/pages/Home.jsx`, add a resume button:

```jsx
<a 
  href="/resume.pdf" 
  download 
  className="btn-secondary"
>
  Download Resume
</a>
```

Place your `resume.pdf` in the `public` folder.

### 6. Add More Sections

Create new sections like:

**Work Experience:**
```jsx
// src/pages/Experience.jsx
function Experience() {
  return (
    <section id="experience">
      <h2>Work Experience</h2>
      {/* Add your experience */}
    </section>
  );
}
```

**Certifications:**
```jsx
// src/pages/Certifications.jsx
function Certifications() {
  return (
    <section id="certifications">
      <h2>Certifications</h2>
      {/* Add your certifications */}
    </section>
  );
}
```

Don't forget to:
1. Import in `App.jsx`
2. Add to navigation in `Navbar.jsx`
3. Create corresponding CSS file

### 7. Change Fonts

Edit `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

body {
  font-family: 'Poppins', sans-serif;
}
```

### 8. Add Animations

Install framer-motion:
```bash
npm install framer-motion
```

Use in components:
```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Your content
</motion.div>
```

### 9. Add Dark Mode

Create a theme toggle:

```jsx
// src/hooks/useTheme.js
import { useState, useEffect } from 'react';

export function useTheme() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme };
}
```

Add dark mode CSS variables in `App.css`:

```css
body.dark {
  --primary-color: #3b82f6;
  --text-primary: #f9fafb;
  --bg-primary: #111827;
  --bg-secondary: #1f2937;
}
```

### 10. Add Blog Section (Future)

You can add a blog section later using:
- Markdown files
- Contentful CMS
- Sanity.io
- Your own backend

## 🚀 Performance Tips

1. **Optimize Images**: Use WebP format, compress images
2. **Lazy Loading**: Load images only when needed
3. **Code Splitting**: React Router already does this
4. **Minify**: Vite handles this in production build

## 📱 Mobile Optimization

All sections are already responsive, but test on:
- iPhone (Safari)
- Android (Chrome)
- iPad
- Different screen sizes

## 🔍 SEO Tips

1. Add sitemap.xml
2. Add robots.txt
3. Use semantic HTML (already done)
4. Add structured data (JSON-LD)
5. Optimize meta descriptions

## 💡 Interview Tips

When showing this portfolio:
1. Explain your design choices
2. Show the responsive design
3. Mention the technologies used
4. Explain the component structure
5. Show the clean code organization
6. Mention future improvements

## 🎯 Next Steps

- [ ] Add actual project screenshots
- [ ] Add testimonials section
- [ ] Add blog section
- [ ] Add analytics
- [ ] Add contact form backend
- [ ] Add loading animations
- [ ] Add 404 page
- [ ] Add accessibility features (ARIA labels)
