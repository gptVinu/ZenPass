# ZenPass - Event Ticketing Platform

A modern, full-stack event ticketing application built with React, Node.js, Express, and MongoDB.

## Features

### For Users
- Browse and search events by category
- View detailed event information
- Book tickets for events
- View booking history
- Secure authentication

### For Organizers
- Create and manage events
- Track ticket sales
- View event analytics
- Manage event details

## Tech Stack

### Frontend
- React 18 with Vite
- React Router for navigation
- Axios for API calls
- Modern CSS with custom design system

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT authentication
- bcrypt for password hashing

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   cd ZenPass
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Copy .env.example to .env and configure your MongoDB URI
   copy .env.example .env
   
   # Start the backend server
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   
   # Start the frontend development server
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## Project Structure

```
ZenPass/
├── backend/
│   ├── src/
│   │   ├── config/          # Database and JWT configuration
│   │   ├── models/          # Mongoose models
│   │   ├── controllers/     # Route controllers
│   │   ├── routes/          # Express routes
│   │   ├── middleware/      # Authentication and validation
│   │   └── server.js        # Entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      # Reusable React components
    │   ├── pages/           # Page components
    │   ├── context/         # React Context (Auth)
    │   ├── services/        # API service layer
    │   ├── styles/          # CSS files
    │   ├── App.jsx          # Main App component
    │   └── main.jsx         # React entry point
    └── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create event (Organizer only)
- `PUT /api/events/:id` - Update event (Organizer only)
- `DELETE /api/events/:id` - Delete event (Organizer only)
- `GET /api/events/organizer/my-events` - Get organizer's events

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user bookings
- `GET /api/bookings/event/:eventId` - Get event bookings (Organizer only)
- `PUT /api/bookings/:id/cancel` - Cancel booking

## Features Highlights

- 🎨 **Modern UI/UX**: Dark theme with glass morphism and smooth animations
- 🔐 **Secure Authentication**: JWT-based with role-based access control
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile
- 🎫 **Real-time Availability**: Automatic ticket availability updates
- 🔍 **Advanced Filtering**: Search and filter events by category
- ✨ **Premium Design**: Gradient backgrounds and micro-interactions

## Default Users

For testing, you can create accounts with different roles:
- **User**: Can browse and book events
- **Organizer**: Can create and manage events

## License

MIT License
