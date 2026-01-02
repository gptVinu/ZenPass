import mongoose from 'mongoose';
import crypto from 'crypto';

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    ticketsBooked: {
        type: Number,
        required: true,
        min: 1
    },
    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },
    ticketCode: {
        type: String,
        unique: true,
        index: true
    },
    bookingDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['confirmed', 'cancelled'],
        default: 'confirmed'
    }
}, { timestamps: true });

// Generate unique ticket code before saving
bookingSchema.pre('save', function (next) {
    if (!this.ticketCode) {
        const timestamp = Date.now().toString(36).toUpperCase();
        const randomStr = crypto.randomBytes(4).toString('hex').toUpperCase();
        this.ticketCode = `ZENPASS-${timestamp}-${randomStr}`;
    }
    next();
});

export default mongoose.model('Booking', bookingSchema);
