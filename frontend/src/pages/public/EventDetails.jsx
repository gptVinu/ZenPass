import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventService } from '../../services/eventService';
import { bookingService } from '../../services/bookingService';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import './EventDetails.css';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, isOrganizer } = useAuth();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const [ticketsToBook, setTicketsToBook] = useState(1);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

    useEffect(() => {
        fetchEvent();
    }, [id]);

    const fetchEvent = async () => {
        try {
            const data = await eventService.getEventById(id);
            setEvent(data);
        } catch (error) {
            console.error('Error fetching event:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = async () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        setError('');
        setSuccess('');
        setBooking(true);

        try {
            await bookingService.createBooking({
                eventId: event._id,
                ticketsBooked: ticketsToBook
            });
            setSuccess(`Successfully booked ${ticketsToBook} ticket(s)!`);
            fetchEvent(); // Refresh event data
        } catch (err) {
            setError(err.response?.data?.message || 'Booking failed. Please try again.');
        } finally {
            setBooking(false);
        }
    };

    const openLightbox = (index) => {
        setCurrentMediaIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
    };

    const nextMedia = () => {
        if (event.highlights && currentMediaIndex < event.highlights.length - 1) {
            setCurrentMediaIndex(currentMediaIndex + 1);
        }
    };

    const prevMedia = () => {
        if (currentMediaIndex > 0) {
            setCurrentMediaIndex(currentMediaIndex - 1);
        }
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (lightboxOpen) {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowRight') nextMedia();
                if (e.key === 'ArrowLeft') prevMedia();
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [lightboxOpen, currentMediaIndex, event]);

    if (loading) {
        return (
            <div className="loading-container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Loader size="large" />
            </div>
        );
    }

    if (!event) {
        return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Event not found</div>;
    }

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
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
        <div className="event-details-page">
            <div className="event-hero">
                <img src={event.image} alt={event.title} className="hero-image" />
                <div className="hero-overlay"></div>
            </div>

            <div className="container">
                <div className="event-content-wrapper">
                    <div className="event-main-content">
                        <div className="event-category-badge">{event.category}</div>
                        <h1 className="event-title-large">{event.title}</h1>

                        <div className="event-meta">
                            <div className="meta-item">
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <div>
                                    <strong>{formatDate(event.date)}</strong>
                                    <span>{formatTime(event.date)}</span>
                                </div>
                            </div>

                            <div className="meta-item">
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <div>
                                    <strong>{event.location}</strong>
                                </div>
                            </div>
                        </div>

                        <div className="event-description">
                            <h2>About This Event</h2>
                            <p>{event.description}</p>
                        </div>
                    </div>

                    <div className="event-sidebar">
                        <div className="booking-card glass-card">
                            <div className="booking-price">
                                {event.price === 0 ? 'Free' : `₹${event.price}`}
                            </div>

                            {error && <div className="error-message">{error}</div>}
                            {success && <div className="success-message">{success}</div>}

                            {!isOrganizer && event.availableTickets > 0 && (
                                <>
                                    <div className="ticket-selector">
                                        <label>Number of Tickets</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max={event.availableTickets}
                                            value={ticketsToBook}
                                            onChange={(e) => setTicketsToBook(parseInt(e.target.value))}
                                        />
                                    </div>

                                    <div className="total-amount">
                                        <span>Total:</span>
                                        <strong>₹{(event.price * ticketsToBook).toFixed(2)}</strong>
                                    </div>

                                    <Button
                                        variant="primary"
                                        size="large"
                                        fullWidth
                                        onClick={handleBooking}
                                        disabled={booking}
                                    >
                                        {booking ? <Loader size="small" color="white" /> : 'Book Now'}
                                    </Button>
                                </>
                            )}

                            {event.availableTickets === 0 && (
                                <div className="sold-out-message">
                                    <strong>Sold Out</strong>
                                    <p>All tickets have been booked</p>
                                </div>
                            )}

                            <div className="availability-info">
                                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                                </svg>
                                <span>{event.availableTickets} of {event.totalTickets} tickets available</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Event Highlights Section */}
                {event.highlights && event.highlights.length > 0 && (
                    <div className="event-highlights-section">
                        <h2>Event Highlights</h2>
                        <div className="highlights-grid">
                            {event.highlights.map((highlight, index) => (
                                <div
                                    key={index}
                                    className="highlight-item glass-card"
                                    onClick={() => openLightbox(index)}
                                >
                                    {highlight.type === 'image' ? (
                                        <img src={highlight.url} alt={`Highlight ${index + 1}`} />
                                    ) : (
                                        <video src={highlight.url} />
                                    )}
                                    <div className="highlight-overlay">
                                        <svg width="40" height="40" fill="white" viewBox="0 0 24 24">
                                            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                        </svg>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Lightbox Modal */}
                        {lightboxOpen && (
                            <div className="lightbox-overlay" onClick={closeLightbox}>
                                <button className="lightbox-close" onClick={closeLightbox}>✕</button>

                                {currentMediaIndex > 0 && (
                                    <button className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); prevMedia(); }}>
                                        ‹
                                    </button>
                                )}

                                <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                                    {event.highlights[currentMediaIndex].type === 'image' ? (
                                        <img src={event.highlights[currentMediaIndex].url} alt={`Highlight ${currentMediaIndex + 1}`} />
                                    ) : (
                                        <video src={event.highlights[currentMediaIndex].url} controls autoPlay />
                                    )}
                                    <div className="lightbox-counter">
                                        {currentMediaIndex + 1} / {event.highlights.length}
                                    </div>
                                </div>

                                {currentMediaIndex < event.highlights.length - 1 && (
                                    <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); nextMedia(); }}>
                                        ›
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventDetails;
