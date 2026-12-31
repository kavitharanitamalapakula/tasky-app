const Task = require('../models/Task');
const ActivityOccurrence = require('../models/ActivityOccurrence');
const { generateTaskOccurrences } = require('../services/occurrenceService');
const { success } = require('../utils/responseUtils');
const { toStartOfDay, addDays } = require('../utils/dateUtils');

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, user: req.user.id });
    await generateTaskOccurrences(task);
    success(res, 201, 'Task created', task);
  } catch (err) { next(err); }
};
exports.getTasks = async (req, res, next) => {
  try {
    const filter = { user: req.user.id };
    for (const key of ['status', 'category', 'priority']) if (req.query[key]) filter[key] = req.query[key];
    if (req.query.search) filter.$text = { $search: req.query.search };
    const tasks = await Task.find(filter).sort({ scheduledDate: 1, scheduledTime: 1 });
    success(res, 200, 'Tasks retrieved', tasks);
  } catch (err) { next(err); }
};
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    success(res, 200, 'Task retrieved', task);
  } catch (err) { next(err); }
};
exports.updateTask = async (req, res, next) => {
  try {
    const currentTask = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!currentTask) return res.status(404).json({ success: false, message: 'Task not found' });
    const scheduledDateChanged = req.body.scheduledDate
      && new Date(req.body.scheduledDate).getTime() !== new Date(currentTask.scheduledDate).getTime();
    if (currentTask.status === 'missed' && req.body.status && req.body.status !== 'missed' && !scheduledDateChanged) {
      return res.status(409).json({ success: false, message: 'Missed tasks cannot change status. Reschedule the task to make it active again.' });
    }
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    if (req.body.status && !scheduledDateChanged) {
      await ActivityOccurrence.updateMany(
        { user: req.user.id, activityType: 'task', activity: task._id },
        { $set: { status: req.body.status, ...(req.body.status === 'completed' ? { completedAt: new Date() } : {}) } }
      );
    }
    await generateTaskOccurrences(task);
    success(res, 200, 'Task updated', task);
  } catch (err) { next(err); }
};
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    await ActivityOccurrence.deleteMany({ user: req.user.id, activityType: 'task', activity: task._id });
    success(res, 200, 'Task deleted');
  } catch (err) { next(err); }
};
exports.updateStatus = async (req, res, next) => {
  try {
    const currentTask = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!currentTask) return res.status(404).json({ success: false, message: 'Task not found' });
    if (currentTask.status === 'missed' && req.body.status !== 'missed') {
      return res.status(409).json({ success: false, message: 'Missed tasks cannot change status. Reschedule the task to make it active again.' });
    }
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, { status: req.body.status }, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    await ActivityOccurrence.updateMany(
      { user: req.user.id, activityType: 'task', activity: task._id },
      { $set: { status: req.body.status, ...(req.body.status === 'completed' ? { completedAt: new Date() } : {}) } }
    );
    success(res, 200, 'Task status updated', task);
  } catch (err) { next(err); }
};
exports.getToday = async (req, res, next) => {
  try {
    const start = toStartOfDay();
    const occurrences = await ActivityOccurrence.find({ user: req.user.id, scheduledAt: { $gte: start, $lt: addDays(start, 1) } }).sort({ scheduledAt: 1 });
    success(res, 200, 'Today tasks retrieved', occurrences.filter(o => o.activityType === 'task'));
  } catch (err) { next(err); }
};
exports.getUpcoming = async (req, res, next) => {
  try {
    const start = addDays(toStartOfDay(), 1);
    const occurrences = await ActivityOccurrence.find({ user: req.user.id, activityType: 'task', scheduledAt: { $gte: start } }).sort({ scheduledAt: 1 }).limit(100);
    success(res, 200, 'Upcoming tasks retrieved', occurrences);
  } catch (err) { next(err); }
};
exports.getMissed = async (req, res, next) => {
  try {
    const occurrences = await ActivityOccurrence.find({ user: req.user.id, activityType: 'task', $or: [{ status: 'missed' }, { status: 'pending', deadlineAt: { $lt: new Date() } }] }).sort({ scheduledAt: -1 });
    success(res, 200, 'Missed tasks retrieved', occurrences);
  } catch (err) { next(err); }
};