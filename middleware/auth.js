const jwt = require('jsonwebtoken');
module.exports = {
  ensureAuthenticated: (req, res, next) => {
    // Extract token from Authorization header or cookies
    let token = req.headers['authorization'];
    
    // Fallback to cookies (support both "token" and legacy "jwt")
    if (!token && req.cookies) {
      token = req.cookies.token || req.cookies.jwt;
    }
    
    if (!token) {
      // If no token, redirect to login for browser requests
      if (req.headers.accept && req.headers.accept.includes('text/html')) {
        return res.redirect('/login');
      }
      return res.status(403).send('A token is required for authentication');
    }
    
    // If header contains 'Bearer ', strip it.
    if (typeof token === 'string' && token.startsWith('Bearer ')) {
      token = token.slice(7).trim();
    }

    try {
      const decoded = jwt.verify(token, 'secret123');
      req.user = decoded;
    } catch (err) {
      console.log("Token verification failed:", err.message);
      // Redirect to login for browser requests with invalid token
      if (req.headers.accept && req.headers.accept.includes('text/html')) {
        return res.redirect('/login');
      }
      return res.status(401).send('Invalid Token');
    }
    return next();
  }
};
