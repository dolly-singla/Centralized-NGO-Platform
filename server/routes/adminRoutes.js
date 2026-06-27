const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getAllUsers,
  verifyNGO,
  removeNGO,
  getAllNGOsAdmin,
  getAllCampaignsAdmin
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/dashboard', getDashboard);
router.get('/users', getAllUsers);
router.get('/ngos', getAllNGOsAdmin);
router.get('/campaigns', getAllCampaignsAdmin);
router.put('/verify/:id', verifyNGO);
router.delete('/remove-ngo/:id', removeNGO);

module.exports = router;
