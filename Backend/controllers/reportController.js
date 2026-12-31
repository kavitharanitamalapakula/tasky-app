const Task = require('../models/Task');
const Habit = require('../models/Habit');
const ActivityOccurrence = require('../models/ActivityOccurrence');
const { calculateConsistency } = require('../services/consistencyService');
const { success } = require('../utils/responseUtils');
const { toStartOfDay, addDays } = require('../utils/dateUtils');

const report = async (req, res, next, start, end) => {
  try {
    const consistency = await calculateConsistency(req.user.id, start, end);
    const [tasks, habits] = await Promise.all([
      Task.find({ user: req.user.id, scheduledDate: { $gte: start, $lt: end } }).lean(),
      Habit.find({ user: req.user.id }).lean()
    ]);
    const taskIds = tasks.map(t => t._id);
    const taskOccurrences = await ActivityOccurrence.find({ user: req.user.id, activityType: 'task', activity: { $in: taskIds }, scheduledAt: { $gte: start, $lt: end } }).lean();
    const habitOccurrences = await ActivityOccurrence.find({ user: req.user.id, activityType: 'habit', scheduledAt: { $gte: start, $lt: end } }).lean();
    success(res, 200, 'Report retrieved', {
      consistency,
      taskCompletion: { scheduled: taskOccurrences.length, completed: taskOccurrences.filter(o => o.status === 'completed').length, missed: taskOccurrences.filter(o => o.status === 'missed').length },
      habitCompletion: { scheduled: habitOccurrences.length, completed: habitOccurrences.filter(o => o.status === 'completed').length, missed: habitOccurrences.filter(o => o.status === 'missed').length },
      totals: { tasks: tasks.length, habits: habits.length }
    });
  } catch (err) { next(err); }
};
exports.daily = (req, res, next) => { const start = toStartOfDay(req.query.date ? new Date(req.query.date) : new Date()); report(req, res, next, start, addDays(start, 1)); };
exports.weekly = (req, res, next) => { const start = toStartOfDay(req.query.date ? new Date(req.query.date) : new Date()); report(req, res, next, start, addDays(start, 7)); };
exports.monthly = (req, res, next) => { const date = req.query.date ? new Date(req.query.date) : new Date(); const start = new Date(date.getFullYear(), date.getMonth(), 1); const end = new Date(date.getFullYear(), date.getMonth() + 1, 1); report(req, res, next, start, end); };
exports.trends = async (req, res, next) => {
  try {
    const end = toStartOfDay(new Date());
    const start = addDays(end, -30);
    const trend = [];
    for (let date = new Date(start); date < end; date = addDays(date, 1)) trend.push({ date: date.toISOString().slice(0, 10), ...(await calculateConsistency(req.user.id, date, addDays(date, 1))) });
    success(res, 200, 'Consistency trends retrieved', trend);
  } catch (err) { next(err); }
};
exports.completedVsMissed = async (req, res, next) => { try { const data = await calculateConsistency(req.user.id, new Date(0), new Date()); success(res, 200, 'Completed versus missed retrieved', { completed: data.completed, missed: data.missed, pending: data.pending }); } catch (err) { next(err); } };
exports.categoryWise = async (req, res, next) => { try { const data = await calculateConsistency(req.user.id, new Date(0), new Date()); success(res, 200, 'Category performance retrieved', data.categoryWise); } catch (err) { next(err); } };