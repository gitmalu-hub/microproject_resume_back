//GOD IS LOVE
//GOD IS LOVE
//GOD IS LOVE
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const db = require("./config/db");


const app = express();
app.use(cors());
app.use(bodyParser.json());

// For file uploads
const upload = multer({ dest: 'uploads/' });

// Signup
app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const [existing] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(400).json({ msg: 'Email already exists' });

    await pool.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password]);
    res.json({ msg: 'Signup successful' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [user] = await pool.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
    if (user.length === 0) return res.status(400).json({ msg: 'Invalid credentials' });
    res.json({ user: user[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload Resume
app.post('/upload', upload.single('resumeFile'), async (req, res) => {
  const { name, email, phone, skills, experience, position, jobTitle, location, expectedSalary } = req.body;
  const resumeFile = req.file.filename; // saved file name
  try {
    await pool.query(
      `INSERT INTO resumes (name, email, phone, skills, experience, position, jobTitle, location, expectedSalary, resumeFile) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, skills, experience, position, jobTitle, location, expectedSalary, resumeFile]
    );
    res.json({ msg: 'Resume uploaded successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get resumes (for Search/Evaluate)
app.get('/resumes', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM resumes');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));