const { body } = require('express-validator');
const createTask = [
  body('title').trim().notEmpty().isLength({ max: 160 }),
  body('scheduledDate').optional().isISO8601(),
  body('deadline').optional({ values: 'falsy' }).isISO8601(),
  body('recurrence').optional().isIn(['One-time', 'Daily', 'Weekly', 'Custom']),
  body('recurrenceEndDate').optional({ values: 'falsy' }).isISO8601(),
  body('priority').optional().isIn(['Low', 'Medium', 'High'])
];
module.exports = { createTask };