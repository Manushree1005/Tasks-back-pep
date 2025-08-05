require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT || 5000, () => console.log('✅ Task Manager API Running...'));
  })
  .catch(err => console.log(err));
mongoose.connection.on('connected', () => {
  console.log('✅ MongoDB is connected!');
});

mongoose.connection.on('error', (err) => {
  console.log('❌ MongoDB connection error:', err);
});
