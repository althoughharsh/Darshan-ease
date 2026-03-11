const express = require('express');
const { createSlot, getSlotsByTemple, getSlotById, updateSlot, deleteSlot } = require('../controllers/slotController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/temple/:templeId', getSlotsByTemple);
router.get('/:id', getSlotById);
router.post('/', authMiddleware, roleMiddleware('ADMIN', 'ORGANIZER'), createSlot);
router.put('/:id', authMiddleware, roleMiddleware('ADMIN', 'ORGANIZER'), updateSlot);
router.delete('/:id', authMiddleware, roleMiddleware('ADMIN', 'ORGANIZER'), deleteSlot);

module.exports = router;
