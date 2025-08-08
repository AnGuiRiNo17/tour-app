require('dotenv').config();
const mongoose = require('mongoose');
const Customer = require('./models/Customer');
const Tour = require('./models/Tour');

async function run(){
  await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Conectado para seed');
  await Customer.deleteMany({});
  await Tour.deleteMany({});

  await Customer.create([
    { name:'Pedro Perez', email:'pedro@example.com', phone:'5551112222' },
    { name:'María López', email:'maria@example.com', phone:'5553334444' }
  ]);

  await Tour.create([
    { name:'Tour Cenotes', description:'Visita a 3 cenotes', duration:'6h', price:700, availableDates:[new Date()] },
    { name:'Tour Ruinas', description:'Tour guiado en ruinas', duration:'4h', price:500, availableDates:[new Date()] }
  ]);

  console.log('Seed OK');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
