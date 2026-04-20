# Md. Naimur Rahman - Portfolio Website

A professional portfolio website built with MERN Stack (MongoDB, Express.js, React, Node.js).

## Features

- **Hero Section**: Profile image, name, title, CTA button, social links
- **About Section**: Bio and skills (React, Node.js, MongoDB, JavaScript)
- **Projects Section**: Dynamic project cards from MongoDB
- **Contact Section**: Working contact form with backend API
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Modern UI**: Dark theme with coral accent colors

## Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)

## Installation

1. Clone the repository
2. Install dependencies:

```bash
# Install all dependencies
cd server && npm install
cd ../client && npm install
```

## Running the Application

### Option 1: Run both servers separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Server runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Client runs on http://localhost:3000

### Option 2: Seed database with sample projects

```bash
cd server
node seed.js
```

## Project Structure

```
portfolio/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── public/
├── server/          # Express backend
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── seed.js
├── images/          # Portfolio assets
└── SPEC.md          # Design specifications
```

## Environment Variables

Create `server/.env`:
```env
MONGO_URI=mongodb://localhost:27017/portfolio
PORT=5000
```

## Tech Stack

- **Frontend**: React, Vite, CSS3
- **Backend**: Express.js, Node.js
- **Database**: MongoDB with Mongoose
- **Fonts**: Poppins (Google Fonts)