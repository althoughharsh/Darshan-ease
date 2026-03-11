const DarshanSlot = require('../models/DarshanSlot');
const Temple = require('../models/Temple');

const createSlot = async (req, res) => {
  try {
    const { temple, date, time, totalSeats, availableSeats, price } = req.body;

    if (!temple || !date || !time || !totalSeats || price === undefined) {
      return res.status(400).json({ message: 'Temple, date, time, totalSeats, and price are required' });
    }

    const templeExists = await Temple.findById(temple);
    if (!templeExists) {
      return res.status(404).json({ message: 'Temple not found' });
    }

    const slot = await DarshanSlot.create({
      temple,
      date,
      time,
      totalSeats,
      availableSeats: availableSeats ?? totalSeats,
      price,
    });

    return res.status(201).json(slot);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create slot', error: error.message });
  }
};

const getSlotsByTemple = async (req, res) => {
  try {
    const slots = await DarshanSlot.find({ temple: req.params.templeId })
      .populate('temple', 'name location')
      .sort({ date: 1, time: 1 });

    return res.status(200).json(slots);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch slots', error: error.message });
  }
};

const getSlotById = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id).populate('temple', 'name location');

    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    return res.status(200).json(slot);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch slot', error: error.message });
  }
};

const updateSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    const updatedSlot = await DarshanSlot.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json(updatedSlot);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update slot', error: error.message });
  }
};

const deleteSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    await slot.deleteOne();
    return res.status(200).json({ message: 'Slot deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete slot', error: error.message });
  }
};

module.exports = {
  createSlot,
  getSlotsByTemple,
  getSlotById,
  updateSlot,
  deleteSlot,
};
