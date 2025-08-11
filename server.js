const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to Negi Ji Enterprises API' });
});

// Services Routes
app.get('/api/services', (req, res) => {
  const services = [
    {
      id: 1,
      category: 'CSC Services',
      services: [
        'Aadhaar Services',
        'PAN Card Services',
        'Birth Certificate',
        'Death Certificate',
        'Income Certificate',
        'Caste Certificate',
        'Domicile Certificate',
        'Marriage Registration'
      ]
    },
    {
      id: 2,
      category: 'Printing Solutions',
      services: [
        'Business Cards',
        'Letterheads',
        'Banners & Flex',
        'Wedding Cards',
        'Invitation Cards',
        'Brochures',
        'Pamphlets',
        'Stickers & Labels'
      ]
    },
    {
      id: 3,
      category: 'Online Solutions',
      services: [
        'Website Development',
        'E-commerce Solutions',
        'Digital Marketing',
        'Social Media Management',
        'SEO Services',
        'Content Writing',
        'Graphic Design',
        'Online Forms'
      ]
    }
  ];
  res.json(services);
});

// Contact Route
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  // Here you would typically save to database
  console.log('Contact form submitted:', { name, email, phone, message });
  res.json({ message: 'Thank you for contacting us! We will get back to you soon.' });
});

// Serve static files from React app
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'frontend/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
}); 