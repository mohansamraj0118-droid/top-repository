const express = require('express');
const app = express();
const path = require('path');

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files from the current directory (so app.js can be loaded)
app.use(express.static(__dirname));

// In-memory array to store user info
let users = [];

// API Endpoint to store user info
app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    
    const newUser = { id: Date.now(), name, email };
    users.push(newUser);
    
    res.status(201).json(newUser);
});

// API Endpoint to retrieve all user info
app.get('/api/users', (req, res) => {
    res.json(users);
});

// Serve a simple HTML page to host the frontend
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>User Info App</title>
            <style>
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 2rem; max-width: 600px; margin: 0 auto; background-color: #f9f9f9; }
                .card { background: white; padding: 1rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-bottom: 1rem; }
                h1, h2 { color: #333; }
                .form-group { margin-bottom: 1rem; }
                label { display: block; margin-bottom: 0.5rem; font-weight: bold; }
                input { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
                button { background-color: #007bff; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 4px; cursor: pointer; font-size: 1rem; }
                button:hover { background-color: #0056b3; }
                .user-item { border-bottom: 1px solid #eee; padding: 0.5rem 0; }
                .user-item:last-child { border-bottom: none; }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>User Info App</h1>
                <form id="userForm">
                    <div class="form-group">
                        <label for="name">Name</label>
                        <input type="text" id="name" placeholder="Enter your name" required />
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" placeholder="Enter your email" required />
                    </div>
                    <button type="submit">Submit Info</button>
                </form>
            </div>

            <div class="card">
                <h2>Stored Users</h2>
                <div id="userList">
                    <p>Loading users...</p>
                </div>
            </div>

            <script src="/app.js"></script>
        </body>
        </html>
    `);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(\`Backend server is running on http://localhost:\${PORT}\`);
});
