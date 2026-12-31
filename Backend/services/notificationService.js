const Task = require('../models/Task');
const Habit = require('../models/Habit');
const Notification = require('../models/Notification');

const generateScheduledNotifications = async (userId) => {
  const [tasks, habits] = await Promise.all([Task.find({ user: userId, reminder: true }), Habit.find({ user: userId, reminder: true, active: true })]);
  const created = [];
  for (const task of tasks) {
    const item = await Notification.findOneAndUpdate(
      { user: userId, activityType: 'task', activity: task._id, title: `Reminder: ${task.title}` },
      { $setOnInsert: { user: userId, activityType: 'task', activity: task._id, title: `Reminder: ${task.title}`, message: task.description || 'Your task is scheduled.', type: 'reminder', scheduledAt: task.scheduledDate } },
      { upsert: true, new: true }
    );
    created.push(item);
  }
  for (const habit of habits) {
    const item = await Notification.findOneAndUpdate(
      { user: userId, activityType: 'habit', activity: habit._id, title: `Reminder: ${habit.name}` },
      { $setOnInsert: { user: userId, activityType: 'habit', activity: habit._id, title: `Reminder: ${habit.name}`, message: habit.description || 'Time for your habit.', type: 'reminder', scheduledAt: habit.startDate } },
      { upsert: true, new: true }
    );
    created.push(item);
  }
  return created;
};
module.exports = { generateScheduledNotifications };