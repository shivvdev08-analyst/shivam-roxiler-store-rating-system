const express = require('express');
const router = express.Router();
const assistantController = require('../controllers/assistantController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

router.post('/chat', assistantController.chat);
router.post('/actions/confirm', assistantController.confirmAction);

module.exports = router;
