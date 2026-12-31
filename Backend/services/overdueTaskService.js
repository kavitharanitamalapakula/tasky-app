const Task = require('../models/Task');
const ActivityOccurrence = require('../models/ActivityOccurrence');
const { toStartOfDay } = require('../utils/dateUtils');

async function markOverdueTasksMissed(now = new Date()) {
  const startOfToday = toStartOfDay(now);
  const pendingStatuses = ['pending', 'in-progress'];

  await ActivityOccurrence.updateMany(
    {
      activityType: 'task',
      status: 'pending',
      scheduledAt: { $lt: startOfToday },
    },
    { $set: { status: 'missed' } }
  );

  await Task.updateMany(
    {
      recurrence: 'One-time',
      status: { $in: pendingStatuses },
      scheduledDate: { $lt: startOfToday },
    },
    { $set: { status: 'missed' } }
  );
}

module.exports = { markOverdueTasksMissed };
