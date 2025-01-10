const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const app = express();

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Your MySQL username
    password: '', // Your MySQL password
    database: 'banking_system'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connected to the database!');
});

app.use(bodyParser.json());

// API Endpoints

// Add User
app.post('/api/users', (req, res) => {
    const { name, dob, city, contact, email, address, password, balance } = req.body;

    const accountNumber = generateAccountNumber();
    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) throw err;
        const query = 'INSERT INTO users (name, dob, city, contact, email, address, password, balance, account_number) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
        db.query(query, [name, dob, city, contact, email, address, hashedPassword, balance, accountNumber], (err, result) => {
            if (err) throw err;
            res.json({ success: true, accountNumber });
        });
    });
});

// Login User
app.post('/api/login', (req, res) => {
    const { accountNumber, password } = req.body;
    const query = 'SELECT * FROM users WHERE account_number = ?';
    db.query(query, [accountNumber], (err, result) => {
        if (err) throw err;
        if (result.length === 0) {
            return res.json({ success: false });
        }

        bcrypt.compare(password, result[0].password, (err, isMatch) => {
            if (err) throw err;
            if (isMatch) {
                res.json({
                    success: true,
                    user: {
                        name: result[0].name,
                        balance: result[0].balance
                    }
                });
            } else {
                res.json({ success: false });
            }
        });
    });
});

// Generate random 10-digit account number
function generateAccountNumber() {
    return Math.floor(1000000000 + Math.random() * 9000000000);
}

// Start server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
