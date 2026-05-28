/*
  =============================================
  PORTFOLIO BACKEND API — server.js
  Hosted on: Render (render.com)
  
  Hatua za deploy kwenye Render:
  1. Pakia folder hii ya "backend" kwenye GitHub repo
  2. Nenda render.com → New → Web Service
  3. Connect GitHub repo yako
  4. Build Command: npm install
  5. Start Command: node server.js
  6. Weka Environment Variables:
     PORT=3001
     ALLOWED_ORIGIN=https://your-vercel-app.vercel.app
  =============================================
*/

const express = require('express');
const cors    = require('cors');
const app     = express();

// =============================================
// CONFIGURATION
// BADILISHA: Weka URL ya Vercel app yako hapa
// =============================================
const PORT           = process.env.PORT || 3001;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*'; // Replace '*' with your Vercel URL in production

// Middleware
app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json());

// =============================================
// ROUTE 1: Health Check
// Test: https://your-app.onrender.com/api/health
// =============================================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Portfolio API is running!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// =============================================
// ROUTE 2: GET — Personal Info
// Test: https://your-app.onrender.com/api/info
// BADILISHA: Taarifa zako halisi
// =============================================
app.get('/api/info', (req, res) => {
  res.json({
    name:     'John Doe',       // BADILISHA: Jina lako
    title:    'Cloud & Full-Stack Developer', // BADILISHA
    location: 'Dar es Salaam, Tanzania',     // BADILISHA
    email:    'johndoe@gmail.com',           // BADILISHA
    phone:    '+255 712 345 678',            // BADILISHA
    bio:      'A passionate developer specializing in cloud platforms, modern web development, and scalable backend systems.', // BADILISHA
    linkedin: 'linkedin.com/in/johndoe',    // BADILISHA
    github:   'github.com/johndoe',         // BADILISHA
  });
});

// =============================================
// ROUTE 3: GET — Skills
// Test: https://your-app.onrender.com/api/skills
// BADILISHA: Skills zako halisi
// =============================================
app.get('/api/skills', (req, res) => {
  const skills = [
    {
      id: 1,
      category: 'Cloud Platforms',
      items: ['Vercel', 'Render', 'AWS', 'Firebase', 'Heroku']  // BADILISHA
    },
    {
      id: 2,
      category: 'Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap'] // BADILISHA
    },
    {
      id: 3,
      category: 'Backend',
      items: ['Node.js', 'Express', 'Python', 'Flask', 'REST APIs'] // BADILISHA
    },
    {
      id: 4,
      category: 'Databases',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase'] // BADILISHA
    },
    {
      id: 5,
      category: 'DevOps & Tools',
      items: ['Git', 'GitHub', 'Docker', 'Linux', 'VS Code'] // BADILISHA
    }
  ];

  res.json({
    total: skills.reduce((sum, s) => sum + s.items.length, 0),
    categories: skills
  });
});

// =============================================
// ROUTE 4: GET — Projects
// Test: https://your-app.onrender.com/api/projects
// BADILISHA: Miradi yako halisi
// =============================================
app.get('/api/projects', (req, res) => {
  const projects = [
    {
      id: 1,
      title:       'Personal Portfolio Website',   // BADILISHA
      description: 'A fully deployed personal portfolio website with React frontend on Vercel and Express backend on Render.', // BADILISHA
      technologies: ['React', 'Node.js', 'Vercel', 'Render'], // BADILISHA
      liveUrl:     'https://your-portfolio.vercel.app',        // BADILISHA
      githubUrl:   'https://github.com/johndoe/portfolio',     // BADILISHA
      year:        2026  // BADILISHA
    },
    {
      id: 2,
      title:       'Student Management System',    // BADILISHA
      description: 'Full-stack web app for managing student records, grades, and attendance with role-based access.', // BADILISHA
      technologies: ['HTML/CSS', 'Flask', 'PostgreSQL', 'Bootstrap'], // BADILISHA
      liveUrl:     'https://student-mgmt.onrender.com', // BADILISHA
      githubUrl:   'https://github.com/johndoe/student-mgmt', // BADILISHA
      year:        2025 // BADILISHA
    },
    {
      id: 3,
      title:       'E-Commerce REST API',  // BADILISHA
      description: 'RESTful API for e-commerce platform with JWT auth, cart management, and Stripe payment integration.', // BADILISHA
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT'], // BADILISHA
      liveUrl:     null,
      githubUrl:   'https://github.com/johndoe/ecommerce-api', // BADILISHA
      year:        2025 // BADILISHA
    }
    // Ongeza miradi zaidi hapa kama {id:4, title:..., ...}
  ];

  res.json({
    total: projects.length,
    projects
  });
});

// =============================================
// ROUTE 5: GET — Single Project by ID
// Test: https://your-app.onrender.com/api/projects/1
// =============================================
app.get('/api/projects/:id', (req, res) => {
  const id = parseInt(req.params.id);
  // Re-use projects array (in real app, use a database)
  const project = { id, title: `Project ${id}`, description: 'Detailed info here' };
  if (!id || isNaN(id)) {
    return res.status(400).json({ error: 'Invalid project ID' });
  }
  res.json(project);
});

// =============================================
// ROUTE 6: POST — Contact Form
// Frontend posts to: https://your-app.onrender.com/api/contact
// =============================================
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'All fields are required: name, email, message'
    });
  }

  // Email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid email format'
    });
  }

  // Log the message (in production, send an email using nodemailer or similar)
  console.log('📩 New contact message received:');
  console.log(`   Name:    ${name}`);
  console.log(`   Email:   ${email}`);
  console.log(`   Message: ${message}`);
  console.log(`   Time:    ${new Date().toISOString()}`);

  /*
    OPTIONAL — Send email using Nodemailer:
    npm install nodemailer
    
    const nodemailer = require('nodemailer');
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,    // weka kwenye Render env vars
        pass: process.env.EMAIL_PASS,    // app password ya Gmail
      }
    });
    await transporter.sendMail({
      from:    email,
      to:      'johndoe@gmail.com',  // BADILISHA: email yako
      subject: `Portfolio Contact from ${name}`,
      text:    message,
    });
  */

  res.status(200).json({
    success: true,
    message: 'Thank you! Your message has been received. I will reply soon.'
  });
});

// =============================================
// 404 Handler
// =============================================
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    availableRoutes: [
      'GET  /api/health',
      'GET  /api/info',
      'GET  /api/skills',
      'GET  /api/projects',
      'GET  /api/projects/:id',
      'POST /api/contact',
    ]
  });
});

// =============================================
// START SERVER
// =============================================
app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio API running on port ${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
  console.log(`   Projects:     http://localhost:${PORT}/api/projects`);
  console.log(`   Skills:       http://localhost:${PORT}/api/skills\n`);
});
