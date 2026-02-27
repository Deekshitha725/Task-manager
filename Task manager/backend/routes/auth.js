const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Simple login route
router.post('/login', async (req, res) => {
  const { email, name } = req.body;
  try {
    // Check if user exists
    let user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    
    // If not, create user
    if (user.rows.length === 0) {
      user = await pool.query(
        'INSERT INTO users (name, email, provider) VALUES ($1, $2, $3) RETURNING *',
        [name, email, 'local']
      );
    }

    // Generate token
    const token = jwt.sign(
      { id: user.rows[0].id, email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: user.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;