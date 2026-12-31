const { body } = require('express-validator');

const register = [
  body('name').trim().isLength({ min: 2, max: 80 }).withMessage('Name must be 2-80 characters'),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
];
const login = [body('email').isEmail().normalizeEmail(), body('password').notEmpty()];

module.exports = { register, login };