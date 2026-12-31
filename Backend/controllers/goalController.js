const Goal = require('../models/Goal');
const ActivityOccurrence = require('../models/ActivityOccurrence');
const { success } = require('../utils/responseUtils');
const progressFor = async (goal) => {
  const ids = [...goal.tasks.map(item => String(item._id || item)), ...goal.habits.map(item => String(item._id || item))];
  if (!ids.length) {
    const completedMilestones = goal.milestones.filter(m => m.completed).length;
    return {
      percentage: goal.milestones.length ? Number(((completedMilestones / goal.milestones.length) * 100).toFixed(2)) : 0,
      completedMilestones,
      totalMilestones: goal.milestones.length
    };
  }
  const occurrences = await ActivityOccurrence.find({ user: goal.user, activity: { $in: ids } }).lean();
  const completed = occurrences.filter(o => o.status === 'completed').length;
  const eligible = occurrences.filter(o => o.status !== 'cancelled' && (o.status === 'completed' || o.status === 'missed' || o.status === 'skipped')).length;
  return { percentage: eligible ? Number(((completed / eligible) * 100).toFixed(2)) : 0, completedMilestones: goal.milestones.filter(m => m.completed).length, totalMilestones: goal.milestones.length };
};
exports.createGoal = async (req, res, next) => { try { const goal = await Goal.create({ ...req.body, user: req.user.id }); success(res, 201, 'Goal created', goal); } catch (err) { next(err); } };
exports.getGoals = async (req, res, next) => { try { const goals = await Goal.find({ user: req.user.id }).populate('tasks habits'); const data = []; for (const goal of goals) data.push({ ...goal.toObject(), progress: await progressFor(goal) }); success(res, 200, 'Goals retrieved', data); } catch (err) { next(err); } };
exports.getGoal = async (req, res, next) => { try { const goal = await Goal.findOne({ _id: req.params.id, user: req.user.id }).populate('tasks habits'); if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' }); success(res, 200, 'Goal retrieved', { ...goal.toObject(), progress: await progressFor(goal) }); } catch (err) { next(err); } };
exports.updateGoal = async (req, res, next) => { try { const goal = await Goal.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true, runValidators: true }); if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' }); success(res, 200, 'Goal updated', goal); } catch (err) { next(err); } };
exports.deleteGoal = async (req, res, next) => { try { const goal = await Goal.findOneAndDelete({ _id: req.params.id, user: req.user.id }); if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' }); success(res, 200, 'Goal deleted'); } catch (err) { next(err); } };
exports.updateMilestone = async (req, res, next) => { try { const goal = await Goal.findOne({ _id: req.params.id, user: req.user.id }); if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' }); const milestone = goal.milestones.id(req.params.milestoneId); if (!milestone) return res.status(404).json({ success: false, message: 'Milestone not found' }); if (req.body.title !== undefined) milestone.title = req.body.title; if (req.body.completed !== undefined) milestone.completed = req.body.completed; if (req.body.dueDate !== undefined) milestone.dueDate = req.body.dueDate; await goal.save(); success(res, 200, 'Milestone updated', milestone); } catch (err) { next(err); } };