const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const eventController = require('../controllers/eventController');
const authenticateToken = require('../middleware/authMiddleware');
const rateLimit = require('express-rate-limit');

console.log("✅ eventRoutes.js loaded");

router.use((req, res, next) => {
  console.log(`➡️ Event Route Hit: ${req.method} ${req.originalUrl}`);
  next();
});

// ✅ Rate limiter: max 10 POST requests per 15 minutes per IP
const eventLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many events created from this IP, please try again later."
});

// ✅ GET all events (no auth)
router.get('/', eventController.getEvents);

// ✅ POST new event (auth + validation + rate limit)
router.post(
  '/',
  authenticateToken,  // ✅ Must be inside route, not globally at file-load
  eventLimiter,
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('date').notEmpty().withMessage('Date is required'),
    body('location').notEmpty().withMessage('Location is required')
  ],
  eventController.createEvent
);

module.exports = router;
