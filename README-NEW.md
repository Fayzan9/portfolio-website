# AI/ML Portfolio Website

A professional, modern portfolio website built with React, TailwindCSS, and Framer Motion. Showcase your AI/ML projects, skills, and expertise with stunning animations and a clean, modular design.

## ✨ Features

- **Responsive Design**: Perfect on all devices (mobile, tablet, desktop)
- **Smooth Animations**: Built with Framer Motion for engaging interactions
- **Modern UI**: TailwindCSS for beautiful, customizable styling
- **Modular Components**: Clean, reusable React components
- **Performance Optimized**: Fast load times and smooth scrolling
- **SEO Friendly**: Optimized for search engines
- **Professional Sections**:
  - Hero/Landing Section
  - Featured Projects Showcase
  - Technical Skills & Expertise
  - About Me Section
  - Contact Form
  - Footer with Social Links

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Styling**: TailwindCSS 3.3.0
- **Animations**: Framer Motion 10.16.16
- **Build Tool**: Vite 5.0.0
- **Linting**: ESLint

## 📦 Project Structure

```
portfolio-website/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx      # Header with navigation menu
│   │   ├── Hero.jsx            # Landing/hero section
│   │   ├── Projects.jsx        # Featured projects showcase
│   │   ├── Skills.jsx          # Technical skills grid
│   │   ├── About.jsx           # About me section
│   │   ├── Contact.jsx         # Contact form
│   │   └── Footer.jsx          # Footer section
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles and tailwind
├── index.html                  # HTML template
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies and scripts
└── .eslintrc.json              # ESLint configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Navigate to project directory**:
   ```bash
   cd portfolio-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

   The site will open automatically at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

To preview the build locally:
```bash
npm run preview
```

## 📝 Customization Guide

### 1. **Update Personal Information**

Edit `src/components/Hero.jsx` to update your name and introduction.

### 2. **Modify Projects**

Update the `projects` array in `src/components/Projects.jsx`:
```javascript
const projects = [
  {
    title: 'Your Project Title',
    description: 'Brief description of your project',
    tags: ['Tech1', 'Tech2', 'Tech3'],
    gradient: 'from-primary-600 to-blue-600',
    icon: '🔥',
  },
  // Add more projects...
]
```

### 3. **Update Skills**

Modify the `skillCategories` in `src/components/Skills.jsx`:
```javascript
const skillCategories = [
  {
    category: 'Your Category',
    skills: ['Skill1', 'Skill2', 'Skill3'],
    color: 'bg-primary-500',
  },
  // Add more categories...
]
```

### 4. **Update Contact Information**

Edit `contactMethods` in `src/components/Contact.jsx`:
```javascript
const contactMethods = [
  {
    icon: '📧',
    title: 'Email',
    value: 'your@email.com',
    link: 'mailto:your@email.com',
  },
  // Add more methods...
]
```

### 5. **Change Colors**

Customize the color scheme in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#your-color',
    600: '#your-color',
    // ...
  }
}
```

### 6. **Add About Information**

Update the text and highlights in `src/components/About.jsx`.

## 🎨 Design Features

### Color Palette
- **Primary**: Sky Blue (#0ea5e9)
- **Dark**: Near Black (#111827, #030712)
- **Accents**: Cyan, Emerald, Purple gradients

### Animations
- Fade-in effects on scroll
- Slide-in animations
- Hover scale and glow effects
- Pulse animations on background elements
- Smooth page transitions

### Responsive Breakpoints
- Mobile: 320px+
- Tablet: 768px+ (md)
- Desktop: 1024px+ (lg)
- Large Desktop: 1280px+ (xl)

## 🌐 Deployment

### Deploying to Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploying to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist/` folder to Netlify, or connect your Git repository.

## 💡 Tips for Best Results

1. **High-Quality Project Images**: Add thumbnails to your projects
2. **Compelling Writing**: Write clear, engaging project descriptions
3. **Regular Updates**: Keep your skills and projects current
4. **Professional Photo**: Update the about section with a professional photo
5. **Real Contact Form**: Integrate with email service (Formspree, EmailJS, etc.)

## 🔗 Useful Resources

- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [Vite Documentation](https://vitejs.dev)

---

**Happy coding! 🚀** Your portfolio is ready to showcase your AI/ML expertise to the world!