import express from 'express';
import { body } from 'express-validator';
import {
    createBooking,
    getMyBookings,
    getEventBookings,
    cancelBooking
} from '../controllers/bookingController.js';
import { protect } from '../middleware/auth.js';
import { authorizeRole } from '../middleware/roleCheck.js';
import { validate } from '../middleware/validation.js';

const router = express.Router();

// Validation rules
const bookingValidation = [
    body('eventId').notEmpty().withMessage('Event ID is required'),
    body('ticketsBooked').isInt({ min: 1 }).withMessage('Must book at least 1 ticket')
];

// All booking routes are protected
router.post('/', protect, bookingValidation, validate, createBooking);
router.get('/my-bookings', protect, getMyBookings);
router.get('/event/:eventId', protect, authorizeRole('organizer'), getEventBookings);
router.put('/:id/cancel', protect, cancelBooking);

export default router;
