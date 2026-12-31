const { body } = require('express-validator');
const habitValidator = [
  body('name').trim().notEmpty().isLength({ max: 160 }),
  body('frequency').optional().isIn(['Daily', 'Weekly', 'Custom']),
  body('startDate').optional().isISO8601()
];
module.exports = habitValidator;