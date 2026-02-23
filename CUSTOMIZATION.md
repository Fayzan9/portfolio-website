# Customization Guide

This guide will help you personalize your AI/ML portfolio website with your own content, projects, and branding.

## 1. Personal Information

### Update Hero Section
File: `src/components/Hero.jsx`

Replace the placeholder text with your information:
```javascript
<h1>
  <span className="text-gradient">Your Title Here</span>
  <br />
  <span className="text-white">Your Subtitle</span>
</h1>

<p className="text-lg md:text-xl text-gray-300">
  Your professional summary...
</p>
```

### Update Navigation Logo
File: `src/components/Navigation.jsx`

Change the logo text:
```javascript
<div className="text-2xl font-bold text-gradient cursor-pointer">
  YOUR_INITIALS
</div>
```

## 2. Projects Section

### Edit Projects
File: `src/components/Projects.jsx`

Find the `projects` array and customize each project:

```javascript
const projects = [
  {
    title: 'My Awesome ML Project',
    description: 'Detailed description of what this project does and its impact',
    tags: ['Python', 'TensorFlow', 'ML'],
    gradient: 'from-primary-600 to-blue-600',
    icon: '🤖',
  },
]
```

**Icon Options**: Use any emoji. Common choices:
- 🤖 for AI/Robots
- 💬 for Chat/NLP
- 👁️ for Computer Vision
- 📈 for Analytics/Time Series
- 🔍 for Search/Detection
- ⚡ for Speed/Optimization

**Gradient Options**:
- `from-primary-600 to-blue-600`
- `from-blue-600 to-cyan-600`
- `from-cyan-600 to-teal-600`
- `from-emerald-600 to-green-600`

## 3. Skills Section

### Update Skills
File: `src/components/Skills.jsx`

Customize the `skillCategories` array:

```javascript
const skillCategories = [
  {
    category: 'Machine Learning Frameworks',
    skills: ['Your', 'Skills', 'Here'],
    color: 'bg-primary-500',
  },
]
```

**Color Options**:
- `bg-primary-500` - Blue
- `bg-blue-500` - Light Blue
- `bg-cyan-500` - Cyan
- `bg-emerald-500` - Green
- `bg-teal-500` - Teal
- `bg-purple-500` - Purple

### Update Statistics
Still in `src/components/Skills.jsx`, find the statistics section:

```javascript
{[
  { label: 'Your Stat 1', value: '10+' },
  { label: 'Your Stat 2', value: '50+' },
]}
```

## 4. About Section

### Update About Content
File: `src/components/About.jsx`

Replace the paragraphs with your story:
```javascript
<p className="text-gray-300 text-lg leading-relaxed">
  Your about text here...
</p>
```

### Update Highlights
Find the highlights array:
```javascript
{[
  'Your achievement 1',
  'Your achievement 2',
  'Your achievement 3',
  'Your achievement 4',
]}
```

### Update Statistics
```javascript
{[
  { number: '10+', label: 'Years Coding' },
  { number: '5+', label: 'Years ML' },
  { number: '50+', label: 'Projects' },
]}
```

### Add Profile Photo
Replace the emoji with an image:
```javascript
<img src="/your-photo.jpg" alt="Profile" className="w-full h-full object-cover" />
```

### Update Social Links
```javascript
{['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
  <a href={`https://your-url/${social}`} key={social}>
    {/* ... */}
  </a>
))}
```

## 5. Contact Section

### Update Contact Methods
File: `src/components/Contact.jsx`

Update the `contactMethods` array:

```javascript
const contactMethods = [
  {
    icon: '📧',
    title: 'Email',
    value: 'your.email@example.com',
    link: 'mailto:your.email@example.com',
  },
  {
    icon: '💼',
    title: 'LinkedIn',
    value: 'linkedin.com/in/yourprofile',
    link: 'https://linkedin.com/in/yourprofile',
  },
]
```

### Integrate Email Service

To make the contact form actually send emails, integrate with a service:

#### Option 1: Formspree
1. Go to [formspree.io](https://formspree.io)
2. Create a new form with your email
3. Update the form submission in Contact.jsx:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' },
  })
  setSubmitted(true)
}
```

#### Option 2: EmailJS
1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Install: `npm install @emailjs/browser`
3. Update the contact form accordingly

## 6. Styling Customization

### Change Color Scheme
File: `tailwind.config.js`

Update the primary colors:
```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    400: '#your-color',
    500: '#your-color',
    600: '#your-color',
    700: '#your-color',
    800: '#your-color',
    900: '#your-color',
  },
}
```

### Add Custom Fonts
In `index.html`, add a Google Font link:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@400;600;700&display=swap" rel="stylesheet">
```

Then in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    fontFamily: {
      sans: ['Your Font', 'sans-serif'],
    },
  }
}
```

### Adjust Animations
In `src/index.css`:
```css
@layer components {
  .your-class {
    @apply animation-duration-300;
  }
}
```

## 7. Footer Customization

### Update Footer Links
File: `src/components/Footer.jsx`

Update the `footerLinks` array:
```javascript
const footerLinks = [
  {
    title: 'Your Section',
    links: ['Link 1', 'Link 2', 'Link 3'],
  },
]
```

### Add Copyright Name
The year is auto-updated, just change the name:
```javascript
© {currentYear} Your Name. All rights reserved.
```

## 8. SEO Optimization

### Update Meta Tags
File: `index.html`

```html
<title>Your Name | AI/ML Portfolio</title>
<meta name="description" content="Your professional description here" />
<meta name="theme-color" content="#111827" />
```

### Add More Meta Tags
```html
<meta property="og:title" content="Your Name - AI/ML Engineer" />
<meta property="og:description" content="Your description" />
<meta property="og:image" content="/your-image.jpg" />
<meta name="twitter:card" content="summary_large_image" />
```

## 9. Adding Custom Components

### Create a New Component
1. Create a file in `src/components/YourComponent.jsx`
2. Import it in `src/App.jsx`
3. Add the section ID and scroll handler

Example:
```javascript
export default function YourComponent() {
  return (
    <section id="your-section" className="py-20">
      <div className="section-container">
        {/* Your content */}
      </div>
    </section>
  )
}
```

## 10. Performance Tips

1. **Optimize Images**: Use WebP format and compress images
2. **Lazy Loading**: Use `whileInView` in Framer Motion for animations
3. **Code Splitting**: Split large components into smaller ones
4. **Reduce Bundle**: Remove unused Tailwind classes

## 11. Testing Your Changes

1. Save your changes
2. The dev server will hot-reload automatically
3. Check all sections for styling and content issues
4. Test on mobile devices (use browser DevTools)

## 12. Common Customizations Checklist

- [ ] Update personal information in Hero
- [ ] Add your projects
- [ ] Update your skills
- [ ] Customize About section
- [ ] Add contact information
- [ ] Change color scheme
- [ ] Update meta tags
- [ ] Test on mobile
- [ ] Deploy to production

---

Need help? Check the component comments or refer to the main README.md file!