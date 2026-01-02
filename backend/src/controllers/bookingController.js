import Booking from '../models/Booking.js';
import Event from '../models/Event.js';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res) => {
    try {
        const { eventId, ticketsBooked } = req.body;

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (event.status !== 'active') {
            return res.status(400).json({ message: 'Event is not available for booking' });
        }

        if (event.availableTickets < ticketsBooked) {
            return res.status(400).json({
                message: `Only ${event.availableTickets} tickets available`
            });
        }

        const totalAmount = event.price * ticketsBooked;

        // Create booking
        const booking = await Booking.create({
            user: req.user._id,
            event: eventId,
            ticketsBooked,
            totalAmount
        });

        // Update available tickets
        event.availableTickets -= ticketsBooked;
        await event.save();

        const populatedBooking = await Booking.findById(booking._id)
            .populate('event', 'title date location')
            .populate('user', 'name email');

        res.status(201).json(populatedBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('event', 'title date location image')
            .sort({ bookingDate: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get bookings for an event
// @route   GET /api/bookings/event/:eventId
// @access  Private/Organizer
export const getEventBookings = async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if user is the organizer
        if (event.organizer.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to view these bookings' });
        }

        const bookings = await Booking.find({ event: req.params.eventId })
            .populate('user', 'name email')
            .sort({ bookingDate: -1 });

        // Calculate statistics
        const stats = {
            totalBookings: bookings.length,
            totalTicketsSold: bookings.reduce((sum, booking) => sum + booking.ticketsBooked, 0),
            totalRevenue: bookings.reduce((sum, booking) => sum + booking.totalAmount, 0),
            bookings
        };

        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
export const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user owns the booking
        if (booking.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to cancel this booking' });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({ message: 'Booking already cancelled' });
        }

        // Update booking status
        booking.status = 'cancelled';
        await booking.save();

        // Return tickets to event
        const event = await Event.findById(booking.event);
        if (event) {
            event.availableTickets += booking.ticketsBooked;
            await event.save();
        }

        res.json({ message: 'Booking cancelled successfully', booking });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
