const toStartOfDay = (value = new Date()) => {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
};
const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};
const isDateKeyInRange = (date, start, end) => {
  const value = toStartOfDay(date).getTime();
  return value >= toStartOfDay(start).getTime() && (!end || value <= toStartOfDay(end).getTime());
};

module.exports = { toStartOfDay, addDays, isDateKeyInRange };