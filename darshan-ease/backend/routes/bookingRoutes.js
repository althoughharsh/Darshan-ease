const express = require('express');
const { bookSlot, getMyBookings, cancelBooking, getAllBookings } = require('../controllers/bookingController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware('USER', 'ADMIN'), bookSlot);
router.get('/my', authMiddleware, getMyBookings);
router.put('/cancel/:id', authMiddleware, cancelBooking);
router.get('/', authMiddleware, roleMiddleware('ADMIN'), getAllBookings);

module.exports = router;
