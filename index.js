const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('<h1>Welcome to Innovate Web Solutions 🚀</h1><p>We deliver cutting-edge corporate web technology.</p>');
});

app.get('/about', (req, res) => {
    res.send('<h1>About Us 🎯</h1><p>We are a professional corporate website rendering high-quality performance solutions.</p>');
});

app.get('/contact', (req, res) => {
    res.send('<h1>Contact Us 📞</h1><p>Email us at: support@innovatewebsolutions.com or call us anytime!</p>');
});

app.get('/products', (req, res) => {
    res.send('<h1>Our Products 📦</h1><p>Explore our premium digital solutions tailored specifically for modern business scaling.</p>');
});

app.listen(PORT, () => {
    console.log(`🚀 Server is successfully running at http://localhost:${PORT}`);
});