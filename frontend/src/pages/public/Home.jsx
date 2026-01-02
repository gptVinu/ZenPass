import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { eventService } from '../../services/eventService';
import EventCard from '../../components/common/EventCard';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import './Home.css';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [highlights, setHighlights] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const data = await eventService.getAllEvents();
            setEvents(data.slice(0, 6)); // Show only 6 events on homepage

            // Extract all highlights from all events
            const allHighlights = [];
            data.forEach(event => {
                if (event.highlights && event.highlights.length > 0) {
                    event.highlights.forEach(highlight => {
                        allHighlights.push({
                            ...highlight,
                            eventTitle: event.title,
                            eventId: event._id
                        });
                    });
                }
            });
            // Shuffle and limit to 10 highlights
            const shuffled = allHighlights.sort(() => 0.5 - Math.random());
            setHighlights(shuffled.slice(0, 10));
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    // Auto-advance carousel
    useEffect(() => {
        if (highlights.length > 0) {
            const timer = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % highlights.length);
            }, 5000);
            return () => clearInterval(timer);
        }
    }, [highlights]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % highlights.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + highlights.length) % highlights.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <div className="home-page">
            {loading ? (
                <div className="page-loading-container">
                    <Loader size="large" />
                    <p>Loading amazing events...</p>
                </div>
            ) : (
                <>
                    {/* Hero Section */}
                    <section className="hero-section">
                        <div className="hero-bg"></div>
                        <div className="container">
                            <div className="hero-content animate-slide-up">
                                <h1 className="hero-title">
                                    Discover Amazing <span className="gradient-text">Events</span>
                                </h1>
                                <p className="hero-subtitle">
                                    Your gateway to incredible experiences. Book tickets for concerts, sports, workshops, and more.
                                </p>
                                <div className="hero-actions">
                                    <Link to="/events">
                                        <Button variant="primary" size="large">Explore Events</Button>
                                    </Link>
                                    <Link to="/register">
                                        <Button variant="secondary" size="large">Get Started</Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Event Highlights Carousel */}
                    {highlights.length > 0 && (
                        <section className="highlights-carousel-section">
                            <div className="container">
                                <div className="section-header">
                                    <h2>Event Highlights</h2>
                                    <p>Discover the best moments from our events</p>
                                </div>

                                <div className="carousel-container">
                                    <div className="carousel-wrapper">
                                        {highlights.map((highlight, index) => (
                                            <Link
                                                key={index}
                                                to={`/events/${highlight.eventId}`}
                                                className={`carousel-slide ${index === currentSlide ? 'active' : ''} ${index === currentSlide - 1 || (currentSlide === 0 && index === highlights.length - 1) ? 'prev' : ''
                                                    } ${index === currentSlide + 1 || (currentSlide === highlights.length - 1 && index === 0) ? 'next' : ''
                                                    }`}
                                            >
                                                {highlight.type === 'image' ? (
                                                    <img src={highlight.url} alt={highlight.eventTitle} />
                                                ) : (
                                                    <video src={highlight.url} muted loop autoPlay />
                                                )}
                                                <div className="slide-overlay">
                                                    <h3>{highlight.eventTitle}</h3>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>

                                    <button className="carousel-nav carousel-prev" onClick={prevSlide}>
                                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    <button className="carousel-nav carousel-next" onClick={nextSlide}>
                                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>

                                    <div className="carousel-indicators">
                                        {highlights.map((_, index) => (
                                            <button
                                                key={index}
                                                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                                                onClick={() => goToSlide(index)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Categories Section */}
                    <section className="categories-section">
                        <div className="container">
                            <div className="section-header">
                                <h2>Browse by Category</h2>
                                <p>Explore events that match your interests</p>
                            </div>

                            <div className="categories-grid">
                                {['Music', 'Sports', 'Arts', 'Technology', 'Business', 'Food'].map((category) => (
                                    <Link
                                        key={category}
                                        to={`/events?category=${category}`}
                                        className="category-card glass-card"
                                    >
                                        <div className="category-icon">
                                            {category === 'Music' && '🎵'}
                                            {category === 'Sports' && '⚽'}
                                            {category === 'Arts' && '🎨'}
                                            {category === 'Technology' && '💻'}
                                            {category === 'Business' && '💼'}
                                            {category === 'Food' && '🍕'}
                                        </div>
                                        <h3>{category}</h3>
                                        <div className="category-arrow">→</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Featured Events */}
                    <section className="featured-section">
                        <div className="container">
                            <div className="section-header">
                                <h2>Upcoming Events</h2>
                                <Link to="/events" className="view-all">View All →</Link>
                            </div>

                            {loading ? (
                                <div className="loading-container">
                                    <Loader size="large" />
                                </div>
                            ) : events.length > 0 ? (
                                <div className="events-grid">
                                    {events.map(event => (
                                        <EventCard key={event._id} event={event} />
                                    ))}
                                </div>
                            ) : (
                                <div className="empty-state">
                                    <p>No events available at the moment</p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Features Section */}
                    <section className="features-section">
                        <div className="container">
                            <h2 className="section-title">Why Choose ZenPass?</h2>
                            <div className="features-grid">
                                <div className="feature-card glass-card">
                                    <div className="feature-icon">🎫</div>
                                    <h3>Easy Booking</h3>
                                    <p>Book tickets for your favorite events in just a few clicks</p>
                                </div>
                                <div className="feature-card glass-card">
                                    <div className="feature-icon">🔒</div>
                                    <h3>Secure Payment</h3>
                                    <p>Your transactions are safe and protected</p>
                                </div>
                                <div className="feature-card glass-card">
                                    <div className="feature-icon">📱</div>
                                    <h3>Digital Tickets</h3>
                                    <p>Access your tickets anytime, anywhere</p>
                                </div>
                                <div className="feature-card glass-card">
                                    <div className="feature-icon">🎉</div>
                                    <h3>Wide Selection</h3>
                                    <p>Discover events across multiple categories</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

export default Home;
