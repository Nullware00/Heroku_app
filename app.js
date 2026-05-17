const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware 
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

// Contact
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Handle form submission
app.post('/contact', (req, res, next) => {
    console.log('Form Data:', req.body);
    next();
});

// Response
app.post('/contact', (req, res) => {
    console.log('Form Data:', req.body);
    res.sendFile(path.join(__dirname, 'views', 'response.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});