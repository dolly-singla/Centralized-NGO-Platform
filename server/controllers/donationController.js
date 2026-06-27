const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');
const Favourite = require('../models/Favourite');

const makeDonation = async (req, res, next) => {
  try {
    const { campaignId, amount } = req.body;

    if (!campaignId || !amount) {
      return res.status(400).json({ success: false, message: 'Campaign ID and amount are required' });
    }

    if (Number(amount) < 1) {
      return res.status(400).json({ success: false, message: 'Donation amount must be at least 1' });
    }

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    if (campaign.status !== 'active') {
      return res.status(400).json({ success: false, message: 'This campaign is no longer active' });
    }

    const donation = await Donation.create({
      donor: req.user._id,
      campaign: campaignId,
      amount: Number(amount),
      paymentStatus: 'completed'
    });

    await Campaign.findByIdAndUpdate(campaignId, {
      $inc: { raisedAmount: Number(amount) }
    });

    res.status(201).json({ success: true, message: 'Donation successful! Thank you for your generosity.', donation });
  } catch (error) {
    next(error);
  }
};

const getDonationHistory = async (req, res, next) => {
  try {
    const donations = await Donation.find({ donor: req.user._id })
      .populate({ path: 'campaign', select: 'title image', populate: { path: 'ngo', select: 'ngoName' } })
      .sort({ donatedAt: -1 });

    res.status(200).json({ success: true, count: donations.length, donations });
  } catch (error) {
    next(error);
  }
};

const toggleFavourite = async (req, res, next) => {
  try {
    const { ngoId } = req.body;
    if (!ngoId) {
      return res.status(400).json({ success: false, message: 'NGO ID is required' });
    }

    const existing = await Favourite.findOne({ donor: req.user._id, ngo: ngoId });
    if (existing) {
      await Favourite.findByIdAndDelete(existing._id);
      return res.status(200).json({ success: true, message: 'Removed from favourites', favourited: false });
    }

    await Favourite.create({ donor: req.user._id, ngo: ngoId });
    res.status(201).json({ success: true, message: 'Added to favourites', favourited: true });
  } catch (error) {
    next(error);
  }
};

const getFavourites = async (req, res, next) => {
  try {
    const favourites = await Favourite.find({ donor: req.user._id })
      .populate('ngo', 'ngoName logo category verified description')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: favourites.length, favourites });
  } catch (error) {
    next(error);
  }
};

module.exports = { makeDonation, getDonationHistory, toggleFavourite, getFavourites };
