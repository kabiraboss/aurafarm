const express = require('express');
const cors = require('cors');
const { getDB } = require('./db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_here';

// Middleware
app.use(cors());
app.use(express.json());

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// --- Routes ---

// 1. Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const db = await getDB();
    
    const existingUser = await db.get('SELECT * FROM Users WHERE email = ?', email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await db.run(
      'INSERT INTO Users (name, email, password_hash, phone) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, phone]
    );

    res.status(201).json({ id: result.lastID, message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = await getDB();
    
    const user = await db.get('SELECT * FROM Users WHERE email = ?', email);
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
    
    const { password_hash, ...userWithoutPassword } = user;
    res.json({ token, user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Properties Routes
app.get('/api/properties', async (req, res) => {
  try {
    const db = await getDB();
    // Support basic filtering (e.g. ?location=Kerala)
    let query = 'SELECT * FROM Properties';
    const params = [];
    
    if (req.query.location) {
      query += ' WHERE location LIKE ?';
      params.push(`%${req.query.location}%`);
    }

    const properties = await db.all(query, params);
    
    const parsedProperties = properties.map(p => ({
      ...p,
      amenities: JSON.parse(p.amenities || '[]'),
      images: JSON.parse(p.images || '[]')
    }));
    
    res.json(parsedProperties);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/properties/:id', async (req, res) => {
  try {
    const db = await getDB();
    const property = await db.get('SELECT * FROM Properties WHERE id = ?', req.params.id);
    
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    property.amenities = JSON.parse(property.amenities || '[]');
    property.images = JSON.parse(property.images || '[]');
    
    res.json(property);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Booking Routes
app.post('/api/bookings', authenticateToken, async (req, res) => {
  try {
    const { property_id, checkin, checkout, guests } = req.body;
    const user_id = req.user.id;
    const db = await getDB();

    const overlappingBookings = await db.get(`
      SELECT COUNT(*) as count FROM Bookings 
      WHERE property_id = ? 
      AND status != 'cancelled'
      AND (
        (checkin <= ? AND checkout >= ?) OR
        (checkin <= ? AND checkout >= ?) OR
        (checkin >= ? AND checkout <= ?)
      )
    `, [property_id, checkout, checkin, checkin, checkout, checkin, checkout]);

    if (overlappingBookings.count > 0) {
      return res.status(400).json({ error: 'Not available for selected dates' });
    }

    const property = await db.get('SELECT price FROM Properties WHERE id = ?', property_id);
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }
    
    const start = new Date(checkin);
    const end = new Date(checkout);
    const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
    const total_amount = nights * property.price;

    const result = await db.run(`
      INSERT INTO Bookings (user_id, property_id, checkin, checkout, guests, total_amount)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [user_id, property_id, checkin, checkout, guests, total_amount]);

    console.log(`[EMAIL MOCK] Email sent to User ID ${user_id} for booking ID ${result.lastID}`);

    res.status(201).json({ 
      id: result.lastID, 
      message: 'Booking successful',
      bookingDetails: { checkin, checkout, total_amount, property_id }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/bookings/user', authenticateToken, async (req, res) => {
  try {
    const db = await getDB();
    const bookings = await db.all(`
      SELECT b.*, p.name as property_name, p.images 
      FROM Bookings b 
      JOIN Properties p ON b.property_id = p.id 
      WHERE b.user_id = ?
    `, req.user.id);
    
    const parsedBookings = bookings.map(b => ({
      ...b,
      images: JSON.parse(b.images || '[]')
    }));

    res.json(parsedBookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/bookings', authenticateToken, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  
  try {
    const db = await getDB();
    const bookings = await db.all(`
      SELECT b.*, p.name as property_name, u.name as user_name, u.email as user_email
      FROM Bookings b 
      JOIN Properties p ON b.property_id = p.id
      JOIN Users u ON b.user_id = u.id
    `);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
