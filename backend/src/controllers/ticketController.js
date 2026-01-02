import Booking from '../models/Booking.js';
import Event from '../models/Event.js';

// Verify ticket code
export const verifyTicket = async (req, res) => {
    try {
        const { ticketCode } = req.body;

        if (!ticketCode) {
            return res.status(400).json({ message: 'Ticket code is required' });
        }

        // Find booking by ticket code
        const booking = await Booking.findOne({ ticketCode })
            .populate('user', 'name email')
            .populate('event', 'title date location');

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Invalid ticket code'
            });
        }

        // Check if booking is cancelled
        if (booking.status === 'cancelled') {
            return res.status(400).json({
                success: false,
                message: 'This ticket has been cancelled',
                booking: {
                    ticketCode: booking.ticketCode,
                    status: booking.status
                }
            });
        }

        // Return booking details
        res.json({
            success: true,
            message: 'Ticket verified successfully',
            booking: {
                ticketCode: booking.ticketCode,
                status: booking.status,
                ticketsBooked: booking.ticketsBooked,
                totalAmount: booking.totalAmount,
                bookingDate: booking.bookingDate,
                user: {
                    name: booking.user.name,
                    email: booking.user.email
                },
                event: {
                    title: booking.event.title,
                    date: booking.event.date,
                    location: booking.event.location
                }
            }
        });
    } catch (error) {
        console.error('Error verifying ticket:', error);
        res.status(500).json({ message: 'Error verifying ticket' });
    }
};
