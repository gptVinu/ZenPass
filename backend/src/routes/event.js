import express from 'express';
import { body } from 'express-validator';
import {
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent,
    getMyEvents
} from '../controllers/eventController.js';
import { protect } from '../middleware/auth.js';
import { authorizeRole } from '../middleware/roleCheck.js';
import { validate } from '../middleware/validation.js';

const router = express.Router();

// Validation rules
const eventValidation = [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('category').isIn(['Music', 'Sports', 'Arts', 'Technology', 'Business', 'Food', 'Other']).withMessage('Invalid category'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('totalTickets').isInt({ min: 1 }).withMessage('Total tickets must be at least 1'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be 0 or greater')
];

// Public routes
router.get('/', getAllEvents);
router.get('/:id', getEventById);

// Protected routes - Organizer only
router.post('/', protect, authorizeRole('organizer'), eventValidation, validate, createEvent);
router.put('/:id', protect, authorizeRole('organizer'), updateEvent);
router.delete('/:id', protect, authorizeRole('organizer'), deleteEvent);
router.get('/organizer/my-events', protect, authorizeRole('organizer'), getMyEvents);

export default router;
