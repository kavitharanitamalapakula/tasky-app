const ActivityOccurrence = require('../models/ActivityOccurrence');
const { toStartOfDay, addDays } = require('../utils/dateUtils');

const getStreaks = async (userId, threshold = 80) => {
  const now = toStartOfDay(new Date());
  const occurrences = await ActivityOccurrence.find({
    user: userId,
    scheduledAt: { $lt: now }
  }).lean();
  const days = {};
  for (const item of occurrences) {
    if (item.status === 'cancelled') continue;
    const key = toStartOfDay(item.scheduledAt).toISOString().slice(0, 10);
    days[key] ||= { total: 0, completed: 0 };
    if (item.status === 'pending' && new Date(item.deadlineAt) >= now) continue;
    days[key].total++;
    if (item.status === 'completed') days[key].completed++;
  }
  const history = Object.entries(days).sort(([a], [b]) => a.localeCompare(b)).map(([date, values]) => ({
    date,
    consistency: values.total ? (values.completed / values.total) * 100 : null,
    qualified: values.total ? (values.completed / values.total) * 100 >= threshold : false
  }));
  let longest = 0, current = 0, running = 0;
  for (let i = 0; i < history.length; i++) {
    if (history[i].qualified) running++;
    else running = 0;
    longest = Math.max(longest, running);
  }
  for (let i = history.length - 1; i >= 0 && history[i].qualified; i--) current++;
  return { currentStreak: current, longestStreak: longest, threshold, history };
};

module.exports = { getStreaks };