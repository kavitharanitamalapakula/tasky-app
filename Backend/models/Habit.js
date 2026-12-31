const mongoose = require('mongoose');
const habitSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, default: '' },
  category: { type: String, default: 'Personal' },
  frequency: { type: String, enum: ['Daily', 'Weekly', 'Custom'], default: 'Daily' },
  weekdays: [{ type: Number, min: 0, max: 6 }],
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  targetTime: { type: String, default: '08:00' },
  reminder: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
  goal: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal' }
}, { timestamps: true });
module.exports = mongoose.model('Habit', habitSchema);