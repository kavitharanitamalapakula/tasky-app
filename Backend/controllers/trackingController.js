const ActivityOccurrence = require('../models/ActivityOccurrence');
const ActivityLog = require('../models/ActivityLog');
const { success } = require('../utils/responseUtils');
const { calculateConsistency } = require('../services/consistencyService');
const { getStreaks } = require('../services/streakService');
const { generateForUser } = require('../services/occurrenceService');
const { toStartOfDay, addDays } = require('../utils/dateUtils');

exports.generate = async (req, res, next) => {
  try { await generateForUser(req.user.id); success(res, 200, 'Occurrences generated'); } catch (err) { next(err); }
};
exports.updateOccurrence = async (req, res, next) => {
  try {
    const allowed = ['pending', 'completed', 'missed', 'skipped', 'cancelled'];
    if (!allowed.includes(req.body.status)) return res.status(422).json({ success: false, message: 'Invalid occurrence status' });
    const currentOccurrence = await ActivityOccurrence.findOne({ _id: req.params.id, user: req.user.id });
    if (!currentOccurrence) return res.status(404).json({ success: false, message: 'Occurrence not found' });
    if (currentOccurrence.status === 'missed' && req.body.status !== 'missed') {
      return res.status(409).json({ success: false, message: 'Missed activity status is locked.' });
    }
    const occurrence = await ActivityOccurrence.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { status: req.body.status, ...(req.body.status === 'completed' ? { completedAt: new Date() } : {}), ...(req.body.status === 'skipped' ? { skippedAt: new Date() } : {}), notes: req.body.notes || '' },
      { new: true, runValidators: true }
    );
    if (!occurrence) return res.status(404).json({ success: false, message: 'Occurrence not found' });
    if (occurrence.activityType === 'task') {
      await require('../models/Task').findOneAndUpdate(
        { _id: occurrence.activity, user: req.user.id },
        { status: req.body.status },
        { runValidators: true }
      );
    }
    await ActivityLog.create({ user: req.user.id, occurrence: occurrence._id, activityType: occurrence.activityType, activity: occurrence.activity, action: req.body.status, notes: req.body.notes || '' });
    success(res, 200, 'Occurrence updated', occurrence);
  } catch (err) { next(err); }
};
exports.daily = async (req, res, next) => {
  try { const date = req.query.date ? new Date(req.query.date) : new Date(); const start = toStartOfDay(date); const data = await ActivityOccurrence.find({ user: req.user.id, scheduledAt: { $gte: start, $lt: addDays(start, 1) } }).sort({ scheduledAt: 1 }); success(res, 200, 'Daily tracking retrieved', data); } catch (err) { next(err); }
};
exports.weekly = async (req, res, next) => {
  try { const start = toStartOfDay(req.query.date ? new Date(req.query.date) : new Date()); const end = addDays(start, 7); const data = await ActivityOccurrence.find({ user: req.user.id, scheduledAt: { $gte: start, $lt: end } }).sort({ scheduledAt: 1 }); success(res, 200, 'Weekly tracking retrieved', data); } catch (err) { next(err); }
};
exports.monthly = async (req, res, next) => {
  try { const date = req.query.date ? new Date(req.query.date) : new Date(); const start = new Date(date.getFullYear(), date.getMonth(), 1); const end = new Date(date.getFullYear(), date.getMonth() + 1, 1); const data = await ActivityOccurrence.find({ user: req.user.id, scheduledAt: { $gte: start, $lt: end } }).sort({ scheduledAt: 1 }); success(res, 200, 'Monthly tracking retrieved', data); } catch (err) { next(err); }
};
exports.history = async (req, res, next) => {
  try { const filter = { user: req.user.id }; if (req.query.activityType) filter.activityType = req.query.activityType; if (req.query.activityId) filter.activity = req.query.activityId; const data = await ActivityLog.find(filter).sort({ recordedAt: -1 }).limit(500); success(res, 200, 'Activity history retrieved', data); } catch (err) { next(err); }
};
exports.consistency = async (req, res, next) => {
  try {
    const now = new Date();
    const day = toStartOfDay(req.query.date ? new Date(req.query.date) : now);
    const weekStart = addDays(day, -day.getDay());
    const monthStart = new Date(day.getFullYear(), day.getMonth(), 1);
    const monthEnd = new Date(day.getFullYear(), day.getMonth() + 1, 1);
    const [daily, weekly, monthly, overall] = await Promise.all([
      calculateConsistency(req.user.id, day, addDays(day, 1), now),
      calculateConsistency(req.user.id, weekStart, addDays(weekStart, 7), now),
      calculateConsistency(req.user.id, monthStart, monthEnd, now),
      calculateConsistency(req.user.id, new Date(0), now, now)
    ]);
    success(res, 200, 'Consistency retrieved', { daily, weekly, monthly, overall });
  } catch (err) { next(err); }
};
exports.streaks = async (req, res, next) => {
  try { const threshold = Number(req.query.threshold) || Number(process.env.STREAK_THRESHOLD) || 80; success(res, 200, 'Streaks retrieved', await getStreaks(req.user.id, threshold)); } catch (err) { next(err); }
};