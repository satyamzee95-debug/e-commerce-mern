const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith('Bearer')) {
    try {
      token = token.split(' ')[1]; // 'Bearer' hata kar sirf token lein
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // User ka ID request mein attach kar dein
      next(); // Agle step par jane dein
    } catch (err) {
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  } else {
    res.status(401).json({ message: "No token, authorization denied" });
  }
};

module.exports = { protect };