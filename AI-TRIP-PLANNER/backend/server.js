const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const dotenv   = require('dotenv');

dotenv.config();

const app = express();

// ── MIDDLEWARE ──
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// ── ROUTES ──
app.use('/api/auth',     require('./routes/authRoutes'));
app.use('/api/hotels',   require('./routes/hotelRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/chatbot',  require('./routes/chatbotRoutes'));

// Contact form (simple)
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: 'Missing fields' });
  console.log(`📧 Contact from ${name} <${email}>: ${subject}`);
  res.json({ success: true, message: 'Message received' });
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', time: new Date() }));

// ── DATABASE ──
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB error:', err.message);
    process.exit(1);
  });
