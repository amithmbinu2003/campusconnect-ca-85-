const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware setup
app.use(cors());
app.use(express.json());  // Required to parse JSON body
app.use('/api/auth', authRoutes);

// 🔥 Debug: log all incoming requests
app.use((req, res, next) => {
  console.log(`🔥 Incoming request: ${req.method} ${req.originalUrl}`);
  next();
});

// ✅ Route registration
app.use('/api/events', require('./routes/eventRoutes'));

// ✅ Default route for test
app.get('/', (req, res) => {
  res.send('CampusConnect Backend Running');
});

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,         // optional in Mongoose 6+
  useUnifiedTopology: true       // optional in Mongoose 6+
})
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

