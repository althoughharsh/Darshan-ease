const express = require('express');
const { makeDonation, getMyDonations, getAllDonations } = require('../controllers/donationController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, makeDonation);
router.get('/my', authMiddleware, getMyDonations);
router.get('/', authMiddleware, roleMiddleware('ADMIN'), getAllDonations);

module.exports = router;
