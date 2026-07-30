const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const router = require('./api/routes/vocabRoutes');

require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Connect to MongoDB Atlas
const db = process.env.MONGODB_URI;
mongoose.set('strictQuery', false); // To suppress the deprecation warning for strictQuery
mongoose.connect(db)
    .then(() => console.log('✅ Connecting successfully to MongoDB Atlas!'))
    .catch(err => console.error('❌ Connecting fail to MongoDB Atlas!', err.message));

// Routes
router(app);

// 404 Error handling
app.use((req, res) => {
    res.status(404).send({ url: `${req.originalUrl} not found` });
});

app.listen(port, () => {
    console.log(`🚀 Server started on port: ${port}`);
});