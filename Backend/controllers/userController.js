const User = require('../models/User');
const { success } = require('../utils/responseUtils');
const sanitize = (user) => user && ({
  id: user._id,
  name: user.name,
  email: user.email,
  timezone: user.timezone,
  remindersEnabled: user.remindersEnabled
});
exports.getProfile = async (req, res, next) => {
  try { success(res, 200, 'Profile retrieved', sanitize(await User.findById(req.user.id))); } catch (err) { next(err); }
};
exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = {};
    for (const key of ['name', 'email', 'timezone', 'remindersEnabled']) {
      if (req.body[key] !== undefined) allowed[key] = key === 'email' ? req.body.email.toLowerCase().trim() : req.body[key];
    }
    const user = await User.findByIdAndUpdate(req.user.id, allowed, { new: true, runValidators: true });
    success(res, 200, 'Profile updated', sanitize(user));
  } catch (err) { next(err); }
};
exports.changePassword = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('+password');
    if (!user || !(await user.comparePassword(req.body.currentPassword))) return res.status(400).json({ success: false, message: 'Your current password is incorrect' });
    user.password = req.body.newPassword;
    user.tokenVersion = (user.tokenVersion || 0) + 1;
    await user.save();
    success(res, 200, 'Password changed');
  } catch (err) { next(err); }
};