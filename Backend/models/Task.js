const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, default: '' },
  category: { type: String, default: 'Personal' },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  scheduledDate: { type: Date, required: true, index: true },
  scheduledTime: { type: String, default: '09:00' },
  deadline: { type: Date },
  recurrence: { type: String, enum: ['One-time', 'Daily', 'Weekly', 'Custom'], default: 'One-time' },
  recurrenceDays: [{ type: Number, min: 0, max: 6 }],
  recurrenceEndDate: { type: Date },
  reminder: { type: Boolean, default: false },
  notes: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'in-progress', 'completed', 'missed', 'cancelled'], default: 'pending' },
  goal: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal' }
}, { timestamps: true });
taskSchema.index({ user: 1, title: 'text', description: 'text', category: 'text' });
module.exports = mongoose.model('Task', taskSchema);