const express = require('express');
const router = express.Router();
const { makeDonation, getDonationHistory, toggleFavourite, getFavourites } = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('donor'), makeDonation);
router.get('/history', protect, authorize('donor'), getDonationHistory);
router.post('/favourite', protect, authorize('donor'), toggleFavourite);
router.get('/favourites', protect, authorize('donor'), getFavourites);

module.exports = router;
