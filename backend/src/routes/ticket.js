import express from 'express';
import { body } from 'express-validator';
import { verifyTicket } from '../controllers/ticketController.js';
import { protect } from '../middleware/auth.js';
import { authorizeRole } from '../middleware/roleCheck.js';
import { validate } from '../middleware/validation.js';

const router = express.Router();

// Validation rules for ticket verification
const verifyTicketValidation = [
    body('ticketCode').trim().notEmpty().withMessage('Ticket code is required')
];

// Verify ticket - organizer only
router.post('/verify', protect, authorizeRole('organizer'), verifyTicketValidation, validate, verifyTicket);

export default router;
