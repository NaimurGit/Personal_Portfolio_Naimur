const mongoose = require('mongoose');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
require('dotenv').config({ path: __dirname + '/.env' });

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with shopping cart, payment integration, and admin dashboard.',
    image: 'https://via.placeholder.com/400x300/1a1a2e/e94560?text=E-Commerce',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    liveLink: '#',
    githubLink: '#'
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task management application with real-time updates and team collaboration features.',
    image: 'https://via.placeholder.com/400x300/16213e/e94560?text=Task+App',
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    liveLink: '#',
    githubLink: '#'
  },
  {
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for social media management with charts and data visualization.',
    image: 'https://via.placeholder.com/400x300/0f3460/e94560?text=Social+Dashboard',
    technologies: ['React', 'Express', 'MongoDB', 'Chart.js'],
    liveLink: '#',
    githubLink: '#'
  },
  {
    title: 'Portfolio Website',
    description: 'Personal portfolio website showcasing projects and skills with modern design.',
    image: 'https://via.placeholder.com/400x300/1a1a2e/e94560?text=Portfolio',
    technologies: ['React', 'Node.js', 'MongoDB'],
    liveLink: '#',
    githubLink: '#'
  },
  {
    title: 'Blog Platform',
    description: 'Full-featured blog platform with authentication, CRUD operations, and comment system.',
    image: 'https://via.placeholder.com/400x300/16213e/e94560?text=Blog+Platform',
    technologies: ['React', 'Express', 'MongoDB', 'JWT'],
    liveLink: '#',
    githubLink: '#'
  },
  {
    title: 'Weather Application',
    description: 'Real-time weather application with location-based forecasts and beautiful UI.',
    image: 'https://via.placeholder.com/400x300/0f3460/e94560?text=Weather+App',
    technologies: ['React', 'OpenWeather API', 'CSS3'],
    liveLink: '#',
    githubLink: '#'
  }
];

const skills = [
  { name: 'React', icon: '/images/icons/react.png', category: 'Frontend' },
  { name: 'Node.js', icon: '/images/icons/nodejs.png', category: 'Backend' },
  { name: 'MongoDB', icon: '/images/icons/mongo.png', category: 'Database' },
  { name: 'JavaScript', icon: '/images/icons/js.png', category: 'Language' }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio')
  .then(async () => {
    console.log('Connected to MongoDB');
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Project.insertMany(projects);
    await Skill.insertMany(skills);
    console.log('Data seeded successfully');
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });