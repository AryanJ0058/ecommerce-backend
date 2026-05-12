// Run: npm run seed
// This creates 1 admin user + 15 sample products in your MongoDB

const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const User     = require('./models/User');
const Product  = require('./models/Product');

dotenv.config();

const products = [
  { name: 'Wireless Bluetooth Headphones', description: 'Premium sound quality with 30hr battery life and active noise cancellation.', price: 2499, category: 'electronics', stock: 50, image: 'https://via.placeholder.com/400x300?text=Headphones' },
  { name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with blue switches, perfect for coding and gaming.', price: 3299, category: 'electronics', stock: 30, image: 'https://via.placeholder.com/400x300?text=Keyboard' },
  { name: 'USB-C Hub 7-in-1', description: 'Multi-port USB-C hub with HDMI, USB 3.0, SD card reader and 100W PD charging.', price: 1799, category: 'electronics', stock: 80, image: 'https://via.placeholder.com/400x300?text=USB+Hub' },
  { name: 'Laptop Stand Aluminium', description: 'Adjustable aluminium laptop stand compatible with all laptops 11-17 inches.', price: 999, category: 'electronics', stock: 60, image: 'https://via.placeholder.com/400x300?text=Laptop+Stand' },
  { name: 'Smartwatch Pro', description: 'Fitness tracker with heart rate monitor, GPS, sleep tracking and 7-day battery.', price: 4999, category: 'electronics', stock: 25, image: 'https://via.placeholder.com/400x300?text=Smartwatch' },
  { name: 'Men\'s Casual T-Shirt', description: 'Premium 100% cotton crew neck t-shirt, available in multiple colours. Sizes S-XXL.', price: 499, category: 'clothing', stock: 200, image: 'https://via.placeholder.com/400x300?text=T-Shirt' },
  { name: 'Women\'s Running Shoes', description: 'Lightweight breathable running shoes with cushioned sole. Perfect for daily runs.', price: 1899, category: 'clothing', stock: 75, image: 'https://via.placeholder.com/400x300?text=Running+Shoes' },
  { name: 'Denim Jacket', description: 'Classic denim jacket with modern fit. Machine washable. Sizes XS-XL.', price: 1499, category: 'clothing', stock: 40, image: 'https://via.placeholder.com/400x300?text=Denim+Jacket' },
  { name: 'Clean Code - Robert C. Martin', description: 'A handbook of agile software craftsmanship. Essential reading for every developer.', price: 799, category: 'books', stock: 100, image: 'https://via.placeholder.com/400x300?text=Clean+Code' },
  { name: 'The Pragmatic Programmer', description: 'Your journey to mastery. 20th anniversary edition with new content and exercises.', price: 899, category: 'books', stock: 90, image: 'https://via.placeholder.com/400x300?text=Pragmatic+Programmer' },
  { name: 'You Don\'t Know JS (6-book set)', description: 'Complete 6-book series diving deep into JavaScript core mechanics.', price: 2199, category: 'books', stock: 45, image: 'https://via.placeholder.com/400x300?text=YDKJS' },
  { name: 'Bamboo Desk Organiser', description: 'Eco-friendly bamboo desk organiser with 5 compartments. Keeps your workspace tidy.', price: 699, category: 'home', stock: 120, image: 'https://via.placeholder.com/400x300?text=Desk+Organiser' },
  { name: 'LED Desk Lamp', description: 'Dimmable LED desk lamp with 5 colour modes, USB charging port and flexible arm.', price: 1299, category: 'home', stock: 55, image: 'https://via.placeholder.com/400x300?text=Desk+Lamp' },
  { name: 'Yoga Mat Premium', description: 'Non-slip 6mm thick yoga mat with carry strap. Ideal for home and studio practice.', price: 849, category: 'sports', stock: 85, image: 'https://via.placeholder.com/400x300?text=Yoga+Mat' },
  { name: 'Resistance Bands Set', description: 'Set of 5 resistance bands (10-50 lbs) with carry bag and exercise guide.', price: 599, category: 'sports', stock: 110, image: 'https://via.placeholder.com/400x300?text=Resistance+Bands' },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name:     'Admin User',
      email:    'admin@example.com',
      password: 'admin123',
      role:     'admin',
    });
    console.log('Admin created: admin@example.com / admin123');

    // Create regular test user
    await User.create({
      name:     'Test User',
      email:    'user@example.com',
      password: 'user123',
      role:     'user',
    });
    console.log('Test user created: user@example.com / user123');

    // Insert products
    await Product.insertMany(products.map(p => ({ ...p, createdBy: admin._id })));
    console.log(`${products.length} products seeded`);

    console.log('\nSeed complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();
