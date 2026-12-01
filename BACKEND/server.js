const express = require('express');
const sqlite = require('better-sqlite3');
const path = require('path');
const cors = require('cors');
const bcrypt = require('bcrypt');
const rateLimit = require('express-rate-limit');
const app = express();

app.use(cors());

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const db = new sqlite('tietokanta.db')

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        username TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL,
        creation_date TEXT DEFAULT CURRENT_TIMESTAMP
    )
`);

app.get('/api/players', (req, res) => {
    const players = db.prepare(
        'SELECT * FROM players ORDER BY kills DESC'
    ).all();
    res.json(players);
});

const registerRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many attempts, try again later.' },
});

const Email_Regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const Username_Regex = /^[a-zA-Z0-9_.-]{3,30}$/;

app.post('/api/register', registerRateLimit, async (req, res) => {
    const { mail, uname, psw } = req.body ?? {};

    if (typeof mail !== 'string' || typeof uname !== 'string' || typeof psw !== 'string') {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const email = mail.trim().toLowerCase();
    const username = uname.trim();

    if (!email || !username || !psw) {
        return res.status(400).json({ error: 'All fields are required.' });
    }
    if (email.length > 254 || !Email_Regex.test(email)) {
        return res.status(400).json({ error: 'Invalid email address.' });
    }
    if (!Username_Regex.test(username)) {
        return res.status(400).json({
            error: 'Username must be 3-30 characters and only contain letters, numbers, _ . -',
        });
    }
    if (psw.length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    }

    try {
        const hash = await bcrypt.hash(psw, 12);

        db.prepare(
            'INSERT INTO users (email, username, password_hash) VALUES (?, ?, ?)'
        ).run(email, username, hash);

        res.status(201).json({ message: 'Account created.' });
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({ error: 'Email or username already in use.' });
        }
        console.error(err);
        res.status(500).json({ error: 'Server error.' });
    }
});

app.listen(3000, () => {
    console.log('Servu pystyssä!');
});