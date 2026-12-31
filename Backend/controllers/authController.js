const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { success } = require('../utils/responseUtils');

const signToken = (user) => jwt.sign(
  { id: user._id, tokenVersion: user.tokenVersion || 0 },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
);
const sanitize = (user) => ({ id: user._id, name: user.name, email: user.email, timezone: user.timezone, remindersEnabled: user.remindersEnabled });

exports.register = async (req, res, next) => {
  try {
    if (await User.findOne({ email: req.body.email.toLowerCase() })) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists' });
    }
    const user = await User.create({ name: req.body.name, email: req.body.email, password: req.body.password, timezone: req.body.timezone });
    success(res, 201, 'Account created', { user: sanitize(user), token: signToken(user) });
  } catch (err) { next(err); }
};
exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password +tokenVersion');
    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).json({ success: false, message: 'Email or password is incorrect' });
    }
    success(res, 200, 'Login successful', { user: sanitize(user), token: signToken(user) });
  } catch (err) { next(err); }
};
exports.forgotPassword = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+resetPasswordTokenHash +resetPasswordExpires');
    if (user) {
      const raw = crypto.randomBytes(32).toString('hex');
      user.resetPasswordTokenHash = crypto.createHash('sha256').update(raw).digest('hex');
      user.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000);
      await user.save({ validateBeforeSave: false });
      if (process.env.NODE_ENV !== 'production') console.log(`Password reset token: ${raw}`);
    }
    success(res, 200, 'If the email exists, reset instructions have been sent');
  } catch (err) { next(err); }
};
exports.resetPassword = async (req, res, next) => {
  try {
    const hash = crypto.createHash('sha256').update(req.params.token).digest('hex');
    const user = await User.findOne({ resetPasswordTokenHash: hash, resetPasswordExpires: { $gt: new Date() } }).select('+password +resetPasswordTokenHash +resetPasswordExpires');
    if (!user) return res.status(400).json({ success: false, message: 'Reset token is invalid or expired' });
    user.password = req.body.password;
    user.resetPasswordTokenHash = undefined;
    user.resetPasswordExpires = undefined;
    user.tokenVersion = (user.tokenVersion || 0) + 1;
    await user.save();
    success(res, 200, 'Password reset successful');
  } catch (err) { next(err); }
};
exports.logout = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { $inc: { tokenVersion: 1 } });
    success(res, 200, 'Logged out');
  } catch (err) { next(err); }
};