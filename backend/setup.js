const { getDB } = require('./db');

async function setup() {
  const db = await getDB();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS Users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      phone TEXT,
      role TEXT DEFAULT 'user'
    );

    CREATE TABLE IF NOT EXISTS Properties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      price REAL NOT NULL,
      description TEXT,
      amenities TEXT,
      images TEXT
    );

    CREATE TABLE IF NOT EXISTS Bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      property_id INTEGER,
      checkin DATE NOT NULL,
      checkout DATE NOT NULL,
      guests INTEGER NOT NULL,
      status TEXT DEFAULT 'pending',
      total_amount REAL,
      FOREIGN KEY(user_id) REFERENCES Users(id),
      FOREIGN KEY(property_id) REFERENCES Properties(id)
    );

    CREATE TABLE IF NOT EXISTS Messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'unread',
      FOREIGN KEY(user_id) REFERENCES Users(id)
    );
  `);

  console.log('Database tables created successfully.');
  
  // Seed initial properties
  const propertiesCount = await db.get('SELECT COUNT(*) as count FROM Properties');
  if (propertiesCount.count === 0) {
    console.log('Seeding properties...');
    const insertProperty = await db.prepare('INSERT INTO Properties (name, location, price, description, amenities, images) VALUES (?, ?, ?, ?, ?, ?)');
    
    await insertProperty.run(
      'Aurafarm Serenity Stay',
      'Kerala, India',
      5500,
      'Experience the calm of nature at our flagship luxury farm stay. Wake up to the sound of birds and enjoy freshly cooked organic meals.',
      JSON.stringify(['WiFi', 'Pool', 'Farm Experience', 'Free Breakfast']),
      JSON.stringify(['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80'])
    );
    
    await insertProperty.run(
      'Mountain Whisper Cottage',
      'Himachal Pradesh, India',
      4200,
      'A cozy wooden cottage nestled in the snowy peaks. Perfect for couples looking for a romantic getaway.',
      JSON.stringify(['WiFi', 'Heater', 'Mountain View', 'Kitchen']),
      JSON.stringify(['https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80'])
    );

    await insertProperty.finalize();
    console.log('Properties seeded successfully.');
  }

  await db.close();
}

setup().catch(console.error);
