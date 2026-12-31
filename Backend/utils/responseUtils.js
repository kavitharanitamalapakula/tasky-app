const success = (res, statusCode = 200, message = 'Success', data) =>
  res.status(statusCode).json({ success: true, message, data });

const error = (res, statusCode = 500, message = 'Server error', errors) =>
  res.status(statusCode).json({ success: false, message, ...(errors ? { errors } : {}) });

module.exports = { success, error };