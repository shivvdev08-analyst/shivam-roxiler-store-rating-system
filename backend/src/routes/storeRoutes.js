const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// Optional authentication middleware for GET routes to attach current user's rating
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authenticateToken(req, res, next);
  }
  next();
};

router.get('/', optionalAuth, storeController.getStores);
router.get('/:id', optionalAuth, storeController.getStoreById);

// Submit and Modify Ratings (Requires login as USER)
router.post('/:storeId/ratings', authenticateToken, authorizeRoles('USER'), storeController.submitRating);
router.put('/:storeId/ratings', authenticateToken, authorizeRoles('USER'), storeController.modifyRating);

module.exports = router;
