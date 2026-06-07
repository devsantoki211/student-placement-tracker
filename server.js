const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes'); 
const interviewRoutes = require('./routes/interviewRoutes'); 
const companyRoutes = require('./routes/companyRoutes'); // 1. ADDED THIS IMPORT

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Mount the routes
app.use('/api/students', studentRoutes);
app.use('/api/interviews', interviewRoutes); 
app.use('/api/companies', companyRoutes); // 2. ADDED THIS ROUTE MOUNT

app.get('/', (req, res) => {
  res.send('Student Placement Tracker API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
