require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/upload', require('./routes/uploadRoutes'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Week 3 MongoDB Connected');
    app.listen(process.env.PORT, () => console.log(Server running on http://localhost:));
  })
  .catch((err) => console.error(err));
