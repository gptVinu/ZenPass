import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { eventService } from '../../services/eventService';
import EventCard from '../../components/common/EventCard';
import Loader from '../../components/common/Loader';
import './EventListing.css';

const EventListing = () => {
    const [searchParams] = useSearchParams();
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = ['All', 'Music', 'Sports', 'Arts', 'Technology', 'Business', 'Food'];

    useEffect(() => {
        // Get category from URL params
        const categoryParam = searchParams.get('category');
        if (categoryParam && categories.includes(categoryParam)) {
            setSelectedCategory(categoryParam);
        }
        fetchEvents();
    }, []);

    useEffect(() => {
        filterEvents();
    }, [selectedCategory, searchTerm, events]);

    const fetchEvents = async () => {
        try {
            const data = await eventService.getAllEvents();
            setEvents(data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterEvents = () => {
        let filtered = events;

        if (selectedCategory !== 'All') {
            filtered = filtered.filter(event => event.category === selectedCategory);
        }

        if (searchTerm) {
            filtered = filtered.filter(event =>
                event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.location.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredEvents(filtered);
    };

    return (
        <div className="event-listing-page">
            <div className="container">
                <div className="listing-header">
                    <h1 className="page-title">Explore Events</h1>
                    <p className="page-subtitle">Find your next amazing experience</p>
                </div>

                {/* Filters */}
                <div className="filters-section">
                    <div className="search-box">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search events..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="category-filters">
                        {categories.map(category => (
                            <button
                                key={category}
                                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Events Grid */}
                {loading ? (
                    <div className="loading-container">
                        <Loader size="large" />
                    </div>
                ) : filteredEvents.length > 0 ? (
                    <>
                        <div className="results-count">
                            {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
                        </div>
                        <div className="events-grid">
                            {filteredEvents.map(event => (
                                <EventCard key={event._id} event={event} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="empty-state">
                        <h3>No events found</h3>
                        <p>Try adjusting your filters or search terms</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventListing;
