const Task = require('../models/Task');
const Habit = require('../models/Habit');
const ActivityOccurrence = require('../models/ActivityOccurrence');
const { addDays, toStartOfDay } = require('../utils/dateUtils');

const combineDateAndTime = (date, time) => {
  const result = toStartOfDay(date);
  if (time && /^\d{2}:\d{2}$/.test(time)) {
    const [h, m] = time.split(':').map(Number);
    result.setHours(h, m, 0, 0);
  }
  return result;
};

const shouldScheduleHabit = (habit, date) => {
  if (habit.frequency === 'Daily') return true;
  if (habit.frequency === 'Weekly') return habit.weekdays?.length ? habit.weekdays.includes(date.getDay()) : true;
  return habit.weekdays?.length ? habit.weekdays.includes(date.getDay()) : true;
};

const generateTaskOccurrences = async (task, horizonDays = 365) => {
  const start = toStartOfDay(task.scheduledDate);
  const recurrenceEnd = task.recurrenceEndDate
    ? toStartOfDay(task.recurrenceEndDate)
    : (task.recurrence !== 'One-time' && task.deadline ? toStartOfDay(task.deadline) : addDays(start, horizonDays));
  const end = task.recurrence === 'One-time' ? start : (recurrenceEnd < addDays(start, horizonDays) ? recurrenceEnd : addDays(start, horizonDays));
  const deadline = task.deadline ? new Date(task.deadline) : null;
  for (let date = new Date(start); date <= end; date = addDays(date, 1)) {
    if (task.recurrence === 'Weekly' && date.getTime() !== start.getTime() && date.getDay() !== start.getDay()) continue;
    if (task.recurrence === 'Custom' && task.recurrenceDays?.length && !task.recurrenceDays.includes(date.getDay())) continue;
    const scheduledAt = combineDateAndTime(date, task.scheduledTime);
    const deadlineAt = deadline || scheduledAt;
    await ActivityOccurrence.updateOne(
      { user: task.user, activityType: 'task', activity: task._id, scheduledAt },
      { $setOnInsert: { user: task.user, activityType: 'task', activity: task._id, activityModel: 'Task', title: task.title, category: task.category, scheduledAt, deadlineAt, status: 'pending' } },
      { upsert: true }
    );
  }
};

const generateHabitOccurrences = async (habit, horizonDays = 365) => {
  if (!habit.active) return;
  const start = toStartOfDay(habit.startDate);
  const naturalEnd = addDays(start, horizonDays);
  const end = habit.endDate ? (new Date(habit.endDate) < naturalEnd ? toStartOfDay(habit.endDate) : naturalEnd) : naturalEnd;
  for (let date = new Date(start); date <= end; date = addDays(date, 1)) {
    if (!shouldScheduleHabit(habit, date)) continue;
    const scheduledAt = combineDateAndTime(date, habit.targetTime);
    await ActivityOccurrence.updateOne(
      { user: habit.user, activityType: 'habit', activity: habit._id, scheduledAt },
      { $setOnInsert: { user: habit.user, activityType: 'habit', activity: habit._id, activityModel: 'Habit', title: habit.name, category: habit.category, scheduledAt, deadlineAt: scheduledAt, status: 'pending' } },
      { upsert: true }
    );
  }
};

const generateForUser = async (userId, horizonDays = 365) => {
  const [tasks, habits] = await Promise.all([
    Task.find({ user: userId }),
    Habit.find({ user: userId, active: true })
  ]);
  for (const task of tasks) await generateTaskOccurrences(task, horizonDays);
  for (const habit of habits) await generateHabitOccurrences(habit, horizonDays);
};

module.exports = { generateTaskOccurrences, generateHabitOccurrences, generateForUser };