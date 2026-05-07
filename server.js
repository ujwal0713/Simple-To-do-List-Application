const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = './users.json';

// Middleware
app.use(cors()); // Allow requests from your frontend
app.use(express.json()); // Parse incoming JSON data

// Serve static frontend files from the same directory
app.use(express.static(__dirname));

// Helper function to read users from JSON file
const readUsers = () => {
    if (!fs.existsSync(DATA_FILE)) return [];
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Signup endpoint
app.post('/api/signup', (req, res) => {
    const { firstname, email, password } = req.body;
    const users = readUsers();

    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'An account with this email already exists' });
    }

    users.push({ firstname, email, password });
    fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
    res.status(201).json({ message: 'Signup successful' });
});

// Login endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const users = readUsers();

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.status(200).json({ message: 'Login successful', firstname: user.firstname });
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});