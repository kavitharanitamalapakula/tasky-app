const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const validate = require('../middleware/validationMiddleware');
const { body } = require('express-validator');
const c = require('../controllers/userController');
router.use(auth);
router.get('/profile', c.getProfile);
router.put('/profile', [
  body('name').optional().trim().isLength({ min: 2, max: 80 }),
  body('email').optional().isEmail(),
  body('timezone').optional().isString().isLength({ max: 80 }),
  body('remindersEnabled').optional().isBoolean()
], validate, c.updateProfile);
router.put('/change-password', [body('currentPassword').notEmpty(), body('newPassword').isLength({ min: 8 })], validate, c.changePassword);
module.exports = router;