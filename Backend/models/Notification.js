const mongoose = require('mongoose');
const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['reminder', 'task', 'habit', 'system'], default: 'reminder' },
  read: { type: Boolean, default: false },
  scheduledAt: { type: Date, index: true },
  activityType: { type: String, enum: ['task', 'habit'] },
  activity: { type: mongoose.Schema.Types.ObjectId }
}, { timestamps: true });
module.exports = mongoose.model('Notification', notificationSchema);