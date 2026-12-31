const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const c = require('../controllers/goalController');
router.use(auth);
router.route('/').get(c.getGoals).post(c.createGoal);
router.route('/:id').get(c.getGoal).put(c.updateGoal).delete(c.deleteGoal);
router.patch('/:id/milestones/:milestoneId', c.updateMilestone);
module.exports = router;