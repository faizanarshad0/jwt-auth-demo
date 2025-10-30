// backend/server.js
const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Hardcoded demo user
const user = {
  id: 1,
  username: "Faizan arshad",
  password: "12345",
  name: "Faizan Arshad",
  email: "faizan@example.com"
};

// Secret key (for demo)
const JWT_SECRET = "mysecretkey123";

// Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === user.username && password === user.password) {
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
      expiresIn: "1h",
    });
    return res.json({ token });
  }
  return res.status(401).json({ message: "Invalid credentials" });
});

// Protected route
app.get("/dashboard", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid or expired token" });
    return res.json({ message: "Welcome to Dashboard", user });
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
