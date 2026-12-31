const mongoose = require('mongoose');
const occurrenceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  activityType: { type: String, enum: ['task', 'habit'], required: true },
  activity: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'activityModel', index: true },
  activityModel: { type: String, enum: ['Task', 'Habit'], required: true },
  title: { type: String, required: true },
  category: { type: String, default: 'Personal' },
  scheduledAt: { type: Date, required: true, index: true },
  deadlineAt: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'completed', 'missed', 'skipped', 'cancelled'], default: 'pending', index: true },
  completedAt: { type: Date },
  skippedAt: { type: Date },
  notes: { type: String, default: '' }
}, { timestamps: true });
occurrenceSchema.index({ user: 1, activityType: 1, activity: 1, scheduledAt: 1 }, { unique: true });
module.exports = mongoose.model('ActivityOccurrence', occurrenceSchema);