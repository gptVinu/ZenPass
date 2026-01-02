import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventService } from '../../services/eventService';
import Loader from '../../components/common/Loader';
import '../user/Dashboard.css'; // Corrected import path

const OrganizerEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const eventsData = await eventService.getMyEvents();
            setEvents(eventsData);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    if (loading) {
        return (
            <div className="loading-container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Loader size="large" />
            </div>
        );
    }

    return (
        <div className="dashboard-page">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>My Events</h1>
                        <p className="user-role">Manage your created events</p>
                    </div>
                    <Link to="/organizer/create-event" className="create-event-btn">
                        <button className="btn btn-primary btn-medium">+ Create Event</button>
                    </Link>
                </div>

                <div className="dashboard-content">
                    {events.length > 0 ? (
                        <div className="events-list">
                            {events.map(event => (
                                <div key={event._id} className="event-item glass-card">
                                    <img src={event.image} alt={event.title} />
                                    <div className="event-info">
                                        <h3>{event.title}</h3>
                                        <p className="event-date">{formatDate(event.date)}</p>
                                        <div className="event-stats">
                                            <span>{event.totalTickets - event.availableTickets} / {event.totalTickets} booked</span>
                                            <span className={`status-badge ${event.status}`}>{event.status}</span>
                                        </div>
                                    </div>
                                    <div className="event-actions">
                                        <Link to={`/organizer/events/${event._id}/edit`}>
                                            <button className="btn btn-secondary btn-small">Edit</button>
                                        </Link>
                                        <Link to={`/events/${event._id}`}>
                                            <button className="btn btn-outline btn-small">View</button>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>You haven't created any events yet</p>
                            <Link to="/organizer/create-event">
                                <button className="btn btn-primary btn-medium">Create Your First Event</button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrganizerEvents;
