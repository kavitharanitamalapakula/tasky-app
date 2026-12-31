const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const c = require('../controllers/journalController');
router.use(auth);
router.route('/').get(c.getEntries).post(c.createEntry);
router.route('/:id').get(c.getEntry).put(c.updateEntry).delete(c.deleteEntry);
module.exports = router;