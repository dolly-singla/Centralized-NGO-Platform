const User = require('../models/User');
const NGO = require('../models/NGO');
const Campaign = require('../models/Campaign');
const Donation = require('../models/Donation');

const getDashboard = async (req, res, next) => {
  try {
    const [totalUsers, totalNGOs, totalCampaigns, totalDonationsResult, recentNGOs, recentUsers] = await Promise.all([
      User.countDocuments(),
      NGO.countDocuments(),
      Campaign.countDocuments(),
      Donation.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }]),
      NGO.find().populate('owner', 'name email').sort({ createdAt: -1 }).limit(5),
      User.find().sort({ createdAt: -1 }).limit(5).select('-password')
    ]);

    const totalDonationAmount = totalDonationsResult[0]?.total || 0;

    res.status(200).json({
      success: true,
      stats: { totalUsers, totalNGOs, totalCampaigns, totalDonationAmount },
      recentNGOs,
      recentUsers
    });
  } catch (error) {
    next(error);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};

const verifyNGO = async (req, res, next) => {
  try {
    const ngo = await NGO.findById(req.params.id);
    if (!ngo) {
      return res.status(404).json({ success: false, message: 'NGO not found' });
    }

    ngo.verified = !ngo.verified;
    await ngo.save();

    const message = ngo.verified ? 'NGO verified successfully' : 'NGO verification revoked';
    res.status(200).json({ success: true, message, verified: ngo.verified, ngo });
  } catch (error) {
    next(error);
  }
};

const removeNGO = async (req, res, next) => {
  try {
    const ngo = await NGO.findById(req.params.id);
    if (!ngo) {
      return res.status(404).json({ success: false, message: 'NGO not found' });
    }

    await Campaign.deleteMany({ ngo: ngo._id });
    await NGO.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'NGO and related campaigns removed successfully' });
  } catch (error) {
    next(error);
  }
};

const getAllNGOsAdmin = async (req, res, next) => {
  try {
    const ngos = await NGO.find().populate('owner', 'name email').sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: ngos.length, ngos });
  } catch (error) {
    next(error);
  }
};

const getAllCampaignsAdmin = async (req, res, next) => {
  try {
    const campaigns = await Campaign.find()
      .populate({ path: 'ngo', select: 'ngoName verified' })
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: campaigns.length, campaigns });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard, getAllUsers, verifyNGO, removeNGO, getAllNGOsAdmin, getAllCampaignsAdmin };
