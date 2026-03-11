const Booking = require('../models/Booking');
const DarshanSlot = require('../models/DarshanSlot');

const bookSlot = async (req, res) => {
  try {
    const { slotId, numberOfTickets } = req.body;

    if (!slotId || !numberOfTickets) {
      return res.status(400).json({ message: 'slotId and numberOfTickets are required' });
    }

    if (numberOfTickets < 1) {
      return res.status(400).json({ message: 'numberOfTickets must be at least 1' });
    }

    const slot = await DarshanSlot.findById(slotId).populate('temple');
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    if (slot.availableSeats < numberOfTickets) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    slot.availableSeats -= numberOfTickets;
    await slot.save();

    const booking = await Booking.create({
      user: req.user._id,
      temple: slot.temple._id,
      slot: slot._id,
      numberOfTickets,
      totalAmount: slot.price * numberOfTickets,
      status: 'CONFIRMED',
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('temple', 'name location')
      .populate('slot', 'date time price');

    return res.status(201).json(populatedBooking);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create booking', error: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('temple', 'name location')
      .populate('slot', 'date time price')
      .sort({ bookedAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch your bookings', error: error.message });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('slot');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const isOwner = booking.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'ADMIN';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Forbidden: You cannot cancel this booking' });
    }

    if (booking.status === 'CANCELLED') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    const slot = await DarshanSlot.findById(booking.slot._id);
    if (slot) {
      slot.availableSeats += booking.numberOfTickets;
      if (slot.availableSeats > slot.totalSeats) {
        slot.availableSeats = slot.totalSeats;
      }
      await slot.save();
    }

    booking.status = 'CANCELLED';
    await booking.save();

    return res.status(200).json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to cancel booking', error: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email role')
      .populate('temple', 'name location')
      .populate('slot', 'date time price')
      .sort({ bookedAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch all bookings', error: error.message });
  }
};

module.exports = {
  bookSlot,
  getMyBookings,
  cancelBooking,
  getAllBookings,
};
