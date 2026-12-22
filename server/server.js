console.log("MONGO_URI set:", !!process.env.MONGO_URI); console.log("JWT_SECRET set:", !!process.env.JWT_SECRET);
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const sessionRoutes = require('./routes/sessionRoutes');

const app = express();

app.use(
  cors({
    origin: (process.env.CLIENT_URL || 'http://localhost:5173')
      .split(',')
      .map((origin) => origin.trim()),
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Smart Study Planner API is running',
  });
});
app.use('/api/auth', authRoutes);
app.use('/api/sessions', sessionRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const start = async () => {
  try {
    if (!process.env.JWT_SECRET || !process.env.JWT_SECRET.trim()) {
      throw new Error('JWT_SECRET is not configured');
    }
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.log("Startup error:", error.message);
    setTimeout(() => process.exit(1), 2000);
  }
};

if (require.main === module) {
  start();
}

module.exports = app;