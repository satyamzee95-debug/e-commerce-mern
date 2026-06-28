const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Routes import karein
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');

// Environment variables aur Database load karein
dotenv.config();
connectDB();

const app = express();

// --- MIDDLEWARES ---
// CORS: Frontend (5173) ko backend (5000) se connect karne ke liye
app.use(cors({
    origin: 'http://localhost:5173', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

// JSON Parser: API request mein data bhejne/paane ke liye
app.use(express.json());

// --- ROUTES ---
// API Endpoint (URL structure: http://localhost:5000/api/products)
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Testing route
app.get('/', (req, res) => {
    res.send("API is running... Everything is configured correctly.");
});

// --- ERROR HANDLING MIDDLEWARE ---
// Agar koi route match na kare toh 404 error
app.use((req, res, next) => {
    res.status(404).json({ message: "Route nahi mila!" });
});

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server successfully running on port ${PORT}`);
});