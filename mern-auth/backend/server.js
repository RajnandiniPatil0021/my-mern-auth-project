const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(express.json()); // To parse JSON bodies
app.use(cors());         // To allow React to talk to the Backend

// Connect to MongoDB (Replace with your actual Connection String)
mongoose.connect('mongodb://127.0.0.1:27017/mern_auth_db')
    .then(() => console.log("MongoDB Connected..."))
    .catch(err => console.log(err));

// Use Routes
app.use('/api', authRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));