const Habit = require('../models/Habit');
const ActivityOccurrence = require('../models/ActivityOccurrence');
const { generateHabitOccurrences } = require('../services/occurrenceService');
const { success } = require('../utils/responseUtils');
exports.createHabit = async (req, res, next) => {
  try { const habit = await Habit.create({ ...req.body, user: req.user.id }); await generateHabitOccurrences(habit); success(res, 201, 'Habit created', habit); } catch (err) { next(err); }
};
exports.getHabits = async (req, res, next) => {
  try { const filter = { user: req.user.id }; if (req.query.active !== undefined) filter.active = req.query.active === 'true'; const habits = await Habit.find(filter).sort({ createdAt: -1 }); success(res, 200, 'Habits retrieved', habits); } catch (err) { next(err); }
};
exports.getHabit = async (req, res, next) => {
  try { const habit = await Habit.findOne({ _id: req.params.id, user: req.user.id }); if (!habit) return res.status(404).json({ success: false, message: 'Habit not found' }); success(res, 200, 'Habit retrieved', habit); } catch (err) { next(err); }
};
exports.updateHabit = async (req, res, next) => {
  try { const habit = await Habit.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true, runValidators: true }); if (!habit) return res.status(404).json({ success: false, message: 'Habit not found' }); await generateHabitOccurrences(habit); success(res, 200, 'Habit updated', habit); } catch (err) { next(err); }
};
exports.deleteHabit = async (req, res, next) => {
  try { const habit = await Habit.findOneAndDelete({ _id: req.params.id, user: req.user.id }); if (!habit) return res.status(404).json({ success: false, message: 'Habit not found' }); await ActivityOccurrence.deleteMany({ user: req.user.id, activityType: 'habit', activity: habit._id }); success(res, 200, 'Habit deleted'); } catch (err) { next(err); }
};
exports.toggleHabit = async (req, res, next) => {
  try { const habit = await Habit.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, { active: req.body.active }, { new: true, runValidators: true }); if (!habit) return res.status(404).json({ success: false, message: 'Habit not found' }); if (habit.active) await generateHabitOccurrences(habit); success(res, 200, 'Habit activation updated', habit); } catch (err) { next(err); }
};
exports.getHistory = async (req, res, next) => {
  try { const occurrences = await ActivityOccurrence.find({ user: req.user.id, activityType: 'habit', activity: req.params.id }).sort({ scheduledAt: -1 }); success(res, 200, 'Habit history retrieved', occurrences); } catch (err) { next(err); }
};