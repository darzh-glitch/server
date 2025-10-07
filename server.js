require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Ping
app.get('/api/ping', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

// Serve uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ... routes
const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);

const skillsRouter = require('./routes/skills');
app.use('/api/skills', skillsRouter);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
