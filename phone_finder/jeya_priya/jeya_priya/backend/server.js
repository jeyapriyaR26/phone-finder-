// server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('mongodb+srv://dharaneedharanchinnusamy:DharanEE2005@cluster0.f1tfg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String, required: true },
});

const User = mongoose.model('User', userSchema);

// Login Log Schema
const loginLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  email: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const LoginLog = mongoose.model('LoginLog', loginLogSchema);

// User Login Route
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
  
    try {
      // Find user by username
      const user = await User.findOne({ username });
      if (!user || user.password !== password) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
  
      // Log the login event and save it
      const newLog = new LoginLog({
        userId: user._id,
        email: user.email,
      });
      await newLog.save();
  
      res.status(200).json({
        message: 'Login successful',
        user,
        timestamp: newLog.timestamp, // Include timestamp in response
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  });
  

// Admin Panel - Get All Login Logs
app.get('/api/logs', async (req, res) => {
    try {
      // Populate 'userId' with 'username' field instead of 'name'
      const logs = await LoginLog.find().populate('userId', 'username').sort({ timestamp: -1 });
      res.status(200).json(logs);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  });
  

app.post('/api/auth/register', async (req, res) => {
    const { username, email, password } = req.body;
  
    try {
      // Create a new user instance
      const user = new User({ username, email, password });
      await user.save();
  
      res.status(201).json({ message: 'User registered successfully', user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  });

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
