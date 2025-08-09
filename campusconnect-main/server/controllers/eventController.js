const Event = require('../models/Event');
const { fetchWeather } = require('../utils/weather');  // ✅ NEW IMPORT

// GET all events with weather info
exports.getEvents = async (req, res) => {
  console.log("➡️ GET /api/events called");

  try {
    const events = await Event.find().lean();  // lean() gives plain JS objects

    const enrichedEvents = await Promise.all(events.map(async (event) => {
      const weather = await fetchWeather(event.location, event.date);
      return { ...event, weather };
    }));

    res.json(enrichedEvents);
  } catch (error) {
    console.error('❌ Error fetching events:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// POST a new event
exports.createEvent = async (req, res) => {
  console.log("➡️ POST /api/events called");
  console.log("📦 Request Body:", req.body);

  try {
    const event = new Event(req.body);
    const saved = await event.save();
    console.log("✅ Saved event:", saved);
    res.status(201).json(saved);
  } catch (error) {
    console.error('❌ Error saving event:', error);
    res.status(400).json({ error: 'Failed to save event' });
  }
};

