const express = require('express');
const router = express.Router();
const {
  getAllCampaigns,
  getCampaignById,
  createCampaign,
  updateCampaign,
  deleteCampaign
} = require('../controllers/campaignController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getAllCampaigns);
router.get('/:id', getCampaignById);
router.post('/', protect, authorize('ngo'), upload.single('image'), createCampaign);
router.put('/:id', protect, authorize('ngo'), upload.single('image'), updateCampaign);
router.delete('/:id', protect, authorize('ngo'), deleteCampaign);

module.exports = router;
