const Campaign = require('../models/Campaign');
const NGO = require('../models/NGO');

const getAllCampaigns = async (req, res, next) => {
  try {
    const { status, ngoId } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (ngoId) filter.ngo = ngoId;

    const campaigns = await Campaign.find(filter)
      .populate({ path: 'ngo', select: 'ngoName logo verified', populate: { path: 'owner', select: 'name' } })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: campaigns.length, campaigns });
  } catch (error) {
    next(error);
  }
};

const getCampaignById = async (req, res, next) => {
  try {
    const campaign = await Campaign.findById(req.params.id)
      .populate({ path: 'ngo', select: 'ngoName logo verified address', populate: { path: 'owner', select: 'name' } });

    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    res.status(200).json({ success: true, campaign });
  } catch (error) {
    next(error);
  }
};

const createCampaign = async (req, res, next) => {
  try {
    const ngo = await NGO.findOne({ owner: req.user._id });
    if (!ngo) {
      return res.status(404).json({ success: false, message: 'NGO profile not found. Please complete your NGO profile first.' });
    }

    if (!ngo.verified) {
      return res.status(403).json({ success: false, message: 'Your NGO must be verified before creating campaigns.' });
    }

    const { title, description, goalAmount, deadline } = req.body;

    if (!title || !description || !goalAmount || !deadline) {
      return res.status(400).json({ success: false, message: 'Title, description, goal amount and deadline are required' });
    }

    const imagePath = req.file ? `/uploads/${req.file.filename}` : '';

    const campaign = await Campaign.create({
      ngo: ngo._id,
      title,
      description,
      goalAmount: Number(goalAmount),
      deadline: new Date(deadline),
      image: imagePath
    });

    res.status(201).json({ success: true, message: 'Campaign created successfully', campaign });
  } catch (error) {
    next(error);
  }
};

const updateCampaign = async (req, res, next) => {
  try {
    const ngo = await NGO.findOne({ owner: req.user._id });
    if (!ngo) {
      return res.status(404).json({ success: false, message: 'NGO profile not found' });
    }

    const campaign = await Campaign.findOne({ _id: req.params.id, ngo: ngo._id });
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found or not authorized' });
    }

    const { title, description, goalAmount, deadline, status } = req.body;
    const updates = { title, description, goalAmount: goalAmount ? Number(goalAmount) : undefined, deadline: deadline ? new Date(deadline) : undefined, status };
    if (req.file) updates.image = `/uploads/${req.file.filename}`;

    Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);

    const updated = await Campaign.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });

    res.status(200).json({ success: true, message: 'Campaign updated', campaign: updated });
  } catch (error) {
    next(error);
  }
};

const deleteCampaign = async (req, res, next) => {
  try {
    const ngo = await NGO.findOne({ owner: req.user._id });
    if (!ngo) {
      return res.status(404).json({ success: false, message: 'NGO profile not found' });
    }

    const campaign = await Campaign.findOne({ _id: req.params.id, ngo: ngo._id });
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found or not authorized' });
    }

    await Campaign.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'Campaign deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllCampaigns, getCampaignById, createCampaign, updateCampaign, deleteCampaign };
