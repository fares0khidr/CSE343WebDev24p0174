require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Course Management API is running');
});

app.use('/api/courses', courseRouter);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
    })
    .catch((error) => {
        console.log('MongoDB connection error:', error.message);
    });
