const mongoose = require('mongoose');
const TourSchema = new mongoose.Schema({
  name: {type:String, required:true},
  description: String,
  duration: String,
  price: Number,
  availableDates: [Date]
}, { timestamps: true });
module.exports = mongoose.model('Tour', TourSchema);
