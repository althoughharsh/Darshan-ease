const express = require('express');
const {
  createTemple,
  getAllTemples,
  getTempleById,
  updateTemple,
  deleteTemple,
} = require('../controllers/templeController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getAllTemples);
router.get('/:id', getTempleById);
router.post('/', authMiddleware, roleMiddleware('ADMIN', 'ORGANIZER'), createTemple);
router.put('/:id', authMiddleware, roleMiddleware('ADMIN', 'ORGANIZER'), updateTemple);
router.delete('/:id', authMiddleware, roleMiddleware('ADMIN', 'ORGANIZER'), deleteTemple);

module.exports = router;
