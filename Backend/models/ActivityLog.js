const mongoose = require('mongoose');
const logSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  occurrence: { type: mongoose.Schema.Types.ObjectId, ref: 'ActivityOccurrence', required: true },
  activityType: { type: String, enum: ['task', 'habit'], required: true },
  activity: { type: mongoose.Schema.Types.ObjectId, required: true },
  action: { type: String, enum: ['completed', 'missed', 'skipped', 'cancelled', 'pending'], required: true },
  recordedAt: { type: Date, default: Date.now },
  notes: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('ActivityLog', logSchema);