import { Link } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event }) => {
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <Link to={`/events/${event._id}`} className="event-card-link">
            <div className="event-card glass-card">
                <div className="event-image">
                    <img src={event.image} alt={event.title} />
                    <div className="event-category">{event.category}</div>
                    {event.availableTickets === 0 && (
                        <div className="sold-out-badge">Sold Out</div>
                    )}
                </div>

                <div className="event-content">
                    <h3 className="event-title">{event.title}</h3>
                    <p className="event-description">{event.description.substring(0, 100)}...</p>

                    <div className="event-details">
                        <div className="event-detail">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>{formatDate(event.date)} • {formatTime(event.date)}</span>
                        </div>

                        <div className="event-detail">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{event.location}</span>
                        </div>
                    </div>

                    <div className="event-footer">
                        <div className="event-price">
                            {event.price === 0 ? 'Free' : `₹${event.price}`}
                        </div>
                        <div className="event-tickets">
                            {event.availableTickets} / {event.totalTickets} tickets
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default EventCard;
