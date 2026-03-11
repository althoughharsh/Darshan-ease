const Donation = require('../models/Donation');
const Temple = require('../models/Temple');

const makeDonation = async (req, res) => {
  try {
    const { templeId, amount, message } = req.body;

    if (!templeId || !amount) {
      return res.status(400).json({ message: 'templeId and amount are required' });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' });
    }

    const temple = await Temple.findById(templeId);
    if (!temple) {
      return res.status(404).json({ message: 'Temple not found' });
    }

    const donation = await Donation.create({
      user: req.user._id,
      temple: templeId,
      amount,
      message: message || '',
    });

    const populatedDonation = await Donation.findById(donation._id)
      .populate('user', 'name email')
      .populate('temple', 'name location');

    return res.status(201).json(populatedDonation);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to make donation', error: error.message });
  }
};

const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ user: req.user._id })
      .populate('temple', 'name location')
      .sort({ donatedAt: -1 });

    return res.status(200).json(donations);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch your donations', error: error.message });
  }
};

const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('user', 'name email role')
      .populate('temple', 'name location')
      .sort({ donatedAt: -1 });

    return res.status(200).json(donations);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch all donations', error: error.message });
  }
};

module.exports = {
  makeDonation,
  getMyDonations,
  getAllDonations,
};
