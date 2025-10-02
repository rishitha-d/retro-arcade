require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db'); 

// Import routes
const gameRoutes = require('./routes/gameRoutes');
const authRoutes = require('./routes/authRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/games', gameRoutes);
app.use('/api/auth', authRoutes);
app.use('/api', reviewRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({ error: 'Something went wrong' });
});

// Database sync and server start
(async () => {
  try {
    await sequelize.sync({ alter: true }); // Use { force: true } only in development to reset DB
    console.log('Database synced');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('DB connection failed:', err);
    process.exit(1); 
  }
})();