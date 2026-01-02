import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide an event title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide event description']
    },
    category: {
        type: String,
        required: [true, 'Please provide event category'],
        enum: ['Music', 'Sports', 'Arts', 'Technology', 'Business', 'Food', 'Other']
    },
    date: {
        type: Date,
        required: [true, 'Please provide event date']
    },
    location: {
        type: String,
        required: [true, 'Please provide event location']
    },
    image: {
        type: String,
        default: 'https://via.placeholder.com/800x400?text=Event+Image'
    },
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    totalTickets: {
        type: Number,
        required: [true, 'Please provide total tickets'],
        min: [1, 'Total tickets must be at least 1']
    },
    availableTickets: {
        type: Number,
        min: 0
    },
    price: {
        type: Number,
        required: [true, 'Please provide ticket price'],
        min: [0, 'Price cannot be negative']
    },
    highlights: [{
        type: {
            type: String,
            enum: ['image', 'video']
        },
        url: {
            type: String
        }
    }],
    status: {
        type: String,
        enum: ['active', 'cancelled', 'completed'],
        default: 'active'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Set availableTickets to totalTickets before saving new event
eventSchema.pre('save', function (next) {
    if (this.isNew) {
        this.availableTickets = this.totalTickets;
    }
    next();
});

const Event = mongoose.model('Event', eventSchema);

export default Event;
