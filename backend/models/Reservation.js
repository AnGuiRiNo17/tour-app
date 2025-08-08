const mongoose = require('mongoose');
const ReservationSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  tour: { type: mongoose.Schema.Types.ObjectId, ref: 'Tour', required: true },
  date: { type: Date, required: true },
  people: { type: Number, required: true }
}, { timestamps: true });
module.exports = mongoose.model('Reservation', ReservationSchema);
