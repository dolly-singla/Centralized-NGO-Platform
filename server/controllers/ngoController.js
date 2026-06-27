const NGO = require('../models/NGO');
const Campaign = require('../models/Campaign');

const getAllNGOs = async (req, res, next) => {
  try {
    const { search, category, verified } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { ngoName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) filter.category = category;
    if (verified === 'true') filter.verified = true;

    const ngos = await NGO.find(filter)
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: ngos.length, ngos });
  } catch (error) {
    next(error);
  }
};

const getNGOById = async (req, res, next) => {
  try {
    const ngo = await NGO.findById(req.params.id).populate('owner', 'name email');
    if (!ngo) {
      return res.status(404).json({ success: false, message: 'NGO not found' });
    }

    const campaigns = await Campaign.find({ ngo: ngo._id, status: 'active' });

    res.status(200).json({ success: true, ngo, campaigns });
  } catch (error) {
    next(error);
  }
};

const updateNGOProfile = async (req, res, next) => {
  try {
    const { ngoName, description, category, registrationNumber, address, website } = req.body;

    let ngo = await NGO.findOne({ owner: req.user._id });

    if (!ngo) {
      // Create NGO profile if it doesn't exist
      if (!ngoName || !description || !category || !registrationNumber) {
        return res.status(400).json({
          success: false,
          message: 'NGO name, description, category and registration number are required'
        });
      }

      const logoPath = req.file ? `/uploads/${req.file.filename}` : '';

      ngo = await NGO.create({
        owner: req.user._id,
        ngoName,
        description,
        category,
        registrationNumber,
        address,
        website,
        logo: logoPath
      });

      return res.status(201).json({ success: true, message: 'NGO profile created', ngo });
    }

    // Update existing
    const updates = { ngoName, description, category, registrationNumber, address, website };
    if (req.file) updates.logo = `/uploads/${req.file.filename}`;

    Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);

    ngo = await NGO.findOneAndUpdate({ owner: req.user._id }, updates, { new: true, runValidators: true });

    res.status(200).json({ success: true, message: 'NGO profile updated', ngo });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllNGOs, getNGOById, updateNGOProfile };
