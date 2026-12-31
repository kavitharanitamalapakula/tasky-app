const ActivityOccurrence = require('../models/ActivityOccurrence');

const summarize = (occurrences, now = new Date()) => {
  let completed = 0, missed = 0, pending = 0, cancelled = 0, eligible = 0;
  const categoryMap = {};
  for (const occurrence of occurrences) {
    if (occurrence.status === 'cancelled') { cancelled++; continue; }
    if (occurrence.status === 'completed') {
      completed++; eligible++;
    } else if (occurrence.status === 'skipped') {
      eligible++; missed++;
    } else if (occurrence.status === 'missed') {
      eligible++; missed++;
    } else if (occurrence.status === 'pending' && new Date(occurrence.deadlineAt) < now) {
      eligible++; missed++;
    } else if (occurrence.status === 'pending') {
      pending++;
    }
    const category = occurrence.category || 'Personal';
    if (!categoryMap[category]) categoryMap[category] = { completed: 0, missed: 0, pending: 0, eligible: 0 };
    if (occurrence.status === 'cancelled') continue;
    if (occurrence.status === 'completed') { categoryMap[category].completed++; categoryMap[category].eligible++; }
    else if (occurrence.status === 'skipped' || occurrence.status === 'missed') { categoryMap[category].missed++; categoryMap[category].eligible++; }
    else if (occurrence.status === 'pending' && new Date(occurrence.deadlineAt) < now) { categoryMap[category].missed++; categoryMap[category].eligible++; }
    else { categoryMap[category].pending++; }
  }
  const categoryWise = Object.fromEntries(Object.entries(categoryMap).map(([name, counts]) => [
    name,
    { ...counts, consistency: counts.eligible ? Number(((counts.completed / counts.eligible) * 100).toFixed(2)) : null }
  ]));
  return {
    completed, missed, pending, cancelled,
    eligible,
    consistency: eligible ? Number(((completed / eligible) * 100).toFixed(2)) : null,
    categoryWise
  };
};

const calculateConsistency = async (userId, start, end, now = new Date()) => {
  const occurrences = await ActivityOccurrence.find({
    user: userId,
    scheduledAt: { $gte: start, $lte: end }
  }).lean();
  return summarize(occurrences, now);
};

module.exports = { summarize, calculateConsistency };