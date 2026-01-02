import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/common/LoadingScreen';

// Public pages
import Home from './pages/public/Home';
import EventListing from './pages/public/EventListing';
import EventDetails from './pages/public/EventDetails';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import PrivacyPolicy from './pages/public/PrivacyPolicy';
import TermsOfService from './pages/public/TermsOfService';

// User/Organizer pages
import Dashboard from './pages/user/Dashboard';
import Profile from './pages/user/Profile';
import CreateEvent from './pages/organizer/CreateEvent';
import EditEvent from './pages/organizer/EditEvent';
import VerifyTicket from './pages/organizer/VerifyTicket';
import OrganizerEvents from './pages/organizer/OrganizerEvents'; // Import the new component

import './styles/index.css';

function App() {
    const [showLoading, setShowLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AuthProvider>
            <Router>
                {showLoading && <LoadingScreen />}

                <div className="app">
                    <Navbar />

                    <main className="main-content">
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<Home />} />
                            <Route path="/events" element={<EventListing />} />
                            <Route path="/events/:id" element={<EventDetails />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/privacy" element={<PrivacyPolicy />} />
                            <Route path="/terms" element={<TermsOfService />} />

                            {/* Protected Routes */}
                            <Route
                                path="/profile"
                                element={
                                    <ProtectedRoute>
                                        <Profile />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/dashboard"
                                element={
                                    <ProtectedRoute>
                                        <Dashboard />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Organizer Routes */}
                            <Route
                                path="/organizer/create-event"
                                element={
                                    <ProtectedRoute requireOrganizer={true}>
                                        <CreateEvent />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/organizer/events"
                                element={
                                    <ProtectedRoute requireOrganizer={true}>
                                        <OrganizerEvents />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/organizer/events/:id/edit"
                                element={
                                    <ProtectedRoute requireOrganizer={true}>
                                        <EditEvent />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/organizer/verify-ticket"
                                element={
                                    <ProtectedRoute requireOrganizer={true}>
                                        <VerifyTicket />
                                    </ProtectedRoute>
                                }
                            />
                        </Routes>
                    </main>

                    <Footer />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
