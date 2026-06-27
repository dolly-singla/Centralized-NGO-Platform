const express = require('express');
const router = express.Router();
const { getAllNGOs, getNGOById, updateNGOProfile } = require('../controllers/ngoController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getAllNGOs);
router.get('/:id', getNGOById);
router.put('/profile', protect, authorize('ngo'), upload.single('logo'), updateNGOProfile);

module.exports = router;
