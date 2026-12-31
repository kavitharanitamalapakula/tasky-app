const mongoose = require('mongoose');
const milestoneSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  dueDate: Date
}, { timestamps: true });
const goalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'Personal' },
  startDate: Date,
  targetDate: Date,
  target: { type: String, default: '' },
  status: { type: String, enum: ['active', 'completed', 'paused'], default: 'active' },
  milestones: [milestoneSchema],
  tasks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }],
  habits: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Habit' }]
}, { timestamps: true });
module.exports = mongoose.model('Goal', goalSchema);