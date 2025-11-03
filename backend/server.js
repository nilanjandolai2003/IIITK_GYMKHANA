const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');

// Load env variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create default admin if not exists
const createDefaultAdmin = async () => {
  try {
    const adminExists = await Admin.findOne({ username: 'admin' });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      
      const admin = new Admin({
        username: 'admin',
        password: hashedPassword
      });
      
      await admin.save();
      console.log('Default admin created: username=admin, password=admin123');
    }
  } catch (err) {
    console.error('Error creating default admin:', err);
  }
};

createDefaultAdmin();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));
app.use('/api/members', require('./routes/members'));
app.use('/api/awards', require('./routes/awards'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/clubs', require('./routes/clubs'));


// Test route
app.get('/', (req, res) => {
  res.json({ message: 'IIITK Gymkhana API is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});