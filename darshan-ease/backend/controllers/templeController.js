const Temple = require('../models/Temple');

const createTemple = async (req, res) => {
  try {
    const { name, location, description, imageUrl } = req.body;

    if (!name || !location || !description || !imageUrl) {
      return res.status(400).json({ message: 'All temple fields are required' });
    }

    const temple = await Temple.create({
      name,
      location,
      description,
      imageUrl,
      createdBy: req.user._id,
    });

    return res.status(201).json(temple);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create temple', error: error.message });
  }
};

const getAllTemples = async (req, res) => {
  try {
    const temples = await Temple.find().populate('createdBy', 'name email role').sort({ createdAt: -1 });
    return res.status(200).json(temples);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch temples', error: error.message });
  }
};

const getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id).populate('createdBy', 'name email role');
    if (!temple) {
      return res.status(404).json({ message: 'Temple not found' });
    }

    return res.status(200).json(temple);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch temple', error: error.message });
  }
};

const updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) {
      return res.status(404).json({ message: 'Temple not found' });
    }

    const isOwner = temple.createdBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'ADMIN';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Forbidden: You cannot update this temple' });
    }

    const updatedTemple = await Temple.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json(updatedTemple);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update temple', error: error.message });
  }
};

const deleteTemple = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) {
      return res.status(404).json({ message: 'Temple not found' });
    }

    const isOwner = temple.createdBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'ADMIN';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Forbidden: You cannot delete this temple' });
    }

    await temple.deleteOne();
    return res.status(200).json({ message: 'Temple deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete temple', error: error.message });
  }
};

module.exports = {
  createTemple,
  getAllTemples,
  getTempleById,
  updateTemple,
  deleteTemple,
};
