import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Event from './src/models/Event.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Event.deleteMany({});
        console.log('Cleared existing data');

        // Create sample users
        const users = await User.create([
            {
                name: 'John Organizer',
                email: 'organizer@test.com',
                password: 'password123',
                role: 'organizer'
            },
            {
                name: 'Jane User',
                email: 'user@test.com',
                password: 'password123',
                role: 'user'
            }
        ]);

        console.log('Created sample users');
        console.log('Organizer: organizer@test.com / password123');
        console.log('User: user@test.com / password123');

        // Create sample events
        const events = await Event.create([
            {
                title: 'Summer Music Festival 2024',
                description: 'Join us for an unforgettable night of live music featuring top artists from around the world. Experience incredible performances, amazing vibes, and create memories that will last a lifetime.',
                category: 'Music',
                date: new Date('2024-07-15T18:00:00'),
                location: 'Central Park, New York',
                image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800',
                organizer: users[0]._id,
                totalTickets: 500,
                availableTickets: 500,
                price: 45.00
            },
            {
                title: 'Tech Innovation Summit',
                description: 'Connect with industry leaders and innovators at this premier tech conference. Learn about the latest trends in AI, blockchain, and cloud computing.',
                category: 'Technology',
                date: new Date('2024-08-20T09:00:00'),
                location: 'Convention Center, San Francisco',
                image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
                organizer: users[0]._id,
                totalTickets: 300,
                availableTickets: 300,
                price: 150.00
            },
            {
                title: 'Food & Wine Tasting Experience',
                description: 'Indulge in an exquisite culinary journey featuring wines from renowned vineyards and dishes from award-winning chefs.',
                category: 'Food',
                date: new Date('2024-06-25T19:00:00'),
                location: 'Grand Hotel, Chicago',
                image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800',
                organizer: users[0]._id,
                totalTickets: 100,
                availableTickets: 100,
                price: 85.00
            },
            {
                title: 'Championship Basketball Game',
                description: 'Watch the most exciting basketball match of the season! Premium seats still available.',
                category: 'Sports',
                date: new Date('2024-07-10T20:00:00'),
                location: 'Madison Square Garden, New York',
                image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800',
                organizer: users[0]._id,
                totalTickets: 1000,
                availableTickets: 1000,
                price: 120.00
            },
            {
                title: 'Modern Art Exhibition',
                description: 'Explore contemporary art from emerging artists. This curated collection showcases the future of modern art.',
                category: 'Arts',
                date: new Date('2024-06-30T10:00:00'),
                location: 'Art Gallery, Los Angeles',
                image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800',
                organizer: users[0]._id,
                totalTickets: 200,
                availableTickets: 200,
                price: 0
            },
            {
                title: 'Business Networking Mixer',
                description: 'Expand your professional network at this exclusive event. Meet entrepreneurs, investors, and business leaders.',
                category: 'Business',
                date: new Date('2024-07-05T18:30:00'),
                location: 'Sky Lounge, Miami',
                image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
                organizer: users[0]._id,
                totalTickets: 150,
                availableTickets: 150,
                price: 25.00
            }
        ]);

        console.log(`Created ${events.length} sample events`);
        console.log('✅ Database seeded successfully!');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedData();
