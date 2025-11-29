const express = require("express");
const router = express.Router();
const validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const USER = {
  email: "test@example.com",
  password: "$2b$10$iTxbKWEMb62D.uDEt2BofO0RZX3zyHwbGL21/jFVUHQoxZ.D9.UXy", // Hashed '123456'
  name: "Momina Fatima"
};

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Validate email
  if (!validator.isEmail(email)) {
    return res.status(400).send('Invalid email');
  }

  // Check user
  if (email !== USER.email) {
    return res.status(401).send('Invalid email or password');
  }

  // Compare password
  const match = await bcrypt.compare(password, USER.password);
  if (match) {
    // Generate JWT
    const token = jwt.sign({ email: USER.email, name: USER.name }, 'secret123', { expiresIn: '1h' });
    
    // Set JWT as HTTP-only cookie for browser-based authentication
    // Use cookie name "token" to align with walkthrough and browser testing
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 3600000, // 1 hour
      sameSite: 'strict'
    });
    
    // Also send token in response for API clients
    res.json({ token });
  } else {
    res.status(401).send('Invalid email or password');
  }
});

router.get("/logout", (req, res) => {
  // Clear JWT cookie (both legacy and current names)
  res.clearCookie('jwt');
  res.clearCookie('token');
  
  // Destroy session
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

module.exports = router;