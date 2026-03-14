const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// 1. Load Environment Variables
dotenv.config();

const app = express();

// 2. Middleware
app.use(cors());
app.use(express.json());

// 3. Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/foods', require('./routes/food.routes'));
app.use('/api/orders', require('./routes/order.routes'));
app.use('/api/admin', require('./routes/admin.routes'));

// Root route (Health Check)
app.get('/', (req, res) => {
  res.json({ 
    message: 'Food Ordering API is running!',
    status: 'Connected',
    timestamp: new Date()
  });
});

// 4. Port Configuration
// Using 5001 as a fallback if 5000 is busy
const PORT = process.env.PORT || 5001;

// 5. Database Connection & Server Start
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected Successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    // Exit process with failure
    process.exit(1);
  });

// Handle Unhandled Promise Rejections (Good for Production)
process.on('unhandledRejection', (err) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  process.exit(1);
});