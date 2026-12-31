const mongoose = require('mongoose');
const journalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, default: '' },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now },
  mood: { type: String, default: '' },
  tags: [{ type: String, trim: true }]
}, { timestamps: true });
journalSchema.index({ user: 1, title: 'text', content: 'text', tags: 'text' });
module.exports = mongoose.model('Journal', journalSchema);