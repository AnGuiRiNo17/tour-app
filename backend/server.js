require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const customersRoutes = require('./routes/customers');
const toursRoutes = require('./routes/tours');
const reservationsRoutes = require('./routes/reservations');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/tours', toursRoutes);
app.use('/api/reservations', reservationsRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> {
    console.log('MongoDB conectado');
    app.listen(PORT, ()=> console.log('Server running on', PORT));
  })
  .catch(err => {
    console.error('Error conectando MongoDB:', err.message);
    process.exit(1);
  });
