# Portfolio Website Specification - Md. Naimur Rahman

## 1. Project Overview

- **Project Name**: Md. Naimur Rahman Portfolio
- **Type**: MERN Stack Web Application
- **Core Functionality**: Professional portfolio website showcasing skills, projects, and contact information for a MERN stack developer
- **Target Users**: Potential employers, clients, and collaborators

## 2. UI/UX Specification

### Layout Structure

**Pages:**
1. **Home** - Hero section with profile, name, title, and CTA
2. **About** - Personal bio, skills, and experience
3. **Projects** - Portfolio of completed projects
4. **Contact** - Contact form and social links

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Primary: `#1a1a2e` (Deep Navy)
- Secondary: `#16213e` (Dark Blue)
- Accent: `#e94560` (Coral Red)
- Text Primary: `#ffffff`
- Text Secondary: `#a0a0a0`
- Card Background: `#0f3460`

**Typography:**
- Headings: 'Poppins', sans-serif (700 weight)
- Body: 'Poppins', sans-serif (400 weight)
- Hero Name: 4rem (desktop), 2.5rem (mobile)
- Section Titles: 2.5rem
- Body Text: 1rem

**Spacing:**
- Section Padding: 80px vertical
- Container Max Width: 1200px
- Card Gap: 30px

### Components

**Navbar:**
- Fixed top, transparent on scroll top, solid on scroll
- Logo (initials NR)
- Links: Home, About, Projects, Contact
- Mobile: Hamburger menu

**Hero Section:**
- Full viewport height
- Background: header_bg.png with overlay
- Profile image (naimur.png) - circular, border accent
- Name: "Md. Naimur Rahman"
- Title: "Software Engineer | MERN Stack Developer"
- CTA Button: "View My Work"
- Social icons: Twitter, Facebook, Instagram

**About Section:**
- Two columns: Image + Bio
- Skills grid with icons (react, nodejs, mongo, js)
- Brief introduction text

**Projects Section:**
- Grid layout (3 columns desktop, 2 tablet, 1 mobile)
- Project cards with:
  - Image
  - Title
  - Description
  - Tech stack tags
  - Live demo & GitHub links

**Contact Section:**
- Contact form (name, email, message)
- Submit to backend API
- Success/error feedback
- Social links

**Footer:**
- Copyright text
- Social icons

### Animations
- Smooth scroll on nav click
- Fade-in on scroll for sections
- Hover effects on buttons and cards (scale + shadow)
- Profile image pulse animation

## 3. Functionality Specification

### Backend (Express + MongoDB)

**API Endpoints:**
- `GET /api/projects` - Get all projects
- `POST /api/contact` - Submit contact form
- `GET /api/skills` - Get skills list

**Database Models:**

*Project:*
- title: String
- description: String
- image: String
- technologies: [String]
- liveLink: String
- githubLink: String

*Contact:*
- name: String
- email: String
- message: String
- createdAt: Date

*Skill:*
- name: String
- icon: String
- category: String

### Frontend (React)

**Pages/Components:**
- App.jsx - Main router
- Navbar.jsx
- Hero.jsx
- About.jsx
- Projects.jsx
- Contact.jsx
- Footer.jsx

**State Management:**
- React useState/useEffect for data fetching
- Contact form state

## 4. Acceptance Criteria

- [ ] Navbar is fixed and changes style on scroll
- [ ] Hero displays profile image, name, title correctly
- [ ] Social icons link to respective platforms
- [ ] About section shows skills with icons
- [ ] Projects are displayed in responsive grid
- [ ] Contact form submits to backend and shows feedback
- [ ] All sections are responsive on mobile/tablet/desktop
- [ ] Smooth scroll navigation works
- [ ] Page loads without console errors
- [ ] Backend API handles contact form submissions