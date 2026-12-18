const express = require('express');
const protect = require('../middleware/authMiddleware');
const {
  createSession,
  getSessions,
  getSession,
  updateSession,
  deleteSession,
  updateStatus,
} = require('../controllers/sessionController');

const router = express.Router();

router.use(protect);
router.route('/').post(createSession).get(getSessions);
router.route('/:id').get(getSession).put(updateSession).delete(deleteSession);
router.patch('/:id/status', updateStatus);

module.exports = router;
