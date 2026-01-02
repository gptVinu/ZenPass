import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { bookingService } from '../../services/bookingService';
import { eventService } from '../../services/eventService';
import Loader from '../../components/common/Loader';
import ViewTicketModal from '../../components/common/ViewTicketModal';
import './Dashboard.css';

const Dashboard = () => {
    const { user, isOrganizer } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBooking, setSelectedBooking] = useState(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            if (isOrganizer) {
                const eventsData = await eventService.getMyEvents();
                setEvents(eventsData);
            } else {
                const bookingsData = await bookingService.getMyBookings();
                setBookings(bookingsData);
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Calculate analytics for organizers
    const getAnalytics = () => {
        if (!isOrganizer || events.length === 0) return null;

        const totalEvents = events.length;
        const eventsData = events.map(event => ({
            title: event.title,
            sold: event.totalTickets - event.availableTickets,
            revenue: event.price * (event.totalTickets - event.availableTickets)
        }));

        const totalTicketsSold = eventsData.reduce((sum, item) => sum + item.sold, 0);
        const totalRevenue = eventsData.reduce((sum, item) => sum + item.revenue, 0);

        const upcomingEvents = events.filter(event =>
            new Date(event.date) > new Date() && event.status === 'active'
        ).length;
        const activeEvents = events.filter(event => event.status === 'active').length;

        // Sort for charts (Top 5)
        const topSellingEvents = [...eventsData].sort((a, b) => b.sold - a.sold).slice(0, 5);
        const topRevenueEvents = [...eventsData].sort((a, b) => b.revenue - a.revenue).slice(0, 5);

        return {
            totalEvents,
            totalTicketsSold,
            totalRevenue,
            upcomingEvents,
            activeEvents,
            topSellingEvents,
            topRevenueEvents
        };
    };

    const analytics = getAnalytics();

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    // Helper for rendering SVG bars with Axes and Gridlines
    const renderChart = (data, valueKey, labelKey, colorStart, colorEnd) => {
        if (!data || data.length === 0) return <div className="empty-chart">No data available</div>;

        const maxValue = Math.max(...data.map(d => d[valueKey]));
        // Round up max value for nice Y-axis ticks
        const yMax = Math.ceil(maxValue * 1.1) || 10;

        const chartHeight = 250;
        const chartWidth = 500; // Viewport width
        const padding = { top: 20, right: 20, bottom: 40, left: 60 };
        const width = chartWidth - padding.left - padding.right;
        const height = chartHeight - padding.top - padding.bottom;

        const barWidth = width / data.length * 0.6;
        const gap = width / data.length * 0.4;

        // Generate Y-axis ticks (5 ticks)
        const ticks = 5;
        const yTicks = Array.from({ length: ticks + 1 }, (_, i) => Math.round((yMax / ticks) * i));

        return (
            <div className="chart-wrapper">
                <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="xMidYMid meet">
                    <defs>
                        <linearGradient id={`grad-${valueKey}`} x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor={colorStart} stopOpacity="0.9" />
                            <stop offset="100%" stopColor={colorEnd} stopOpacity="0.7" />
                        </linearGradient>
                    </defs>

                    {/* Gridlines & Y-Axis Labels */}
                    {yTicks.map((tick, i) => {
                        const y = height - (tick / yMax) * height + padding.top;
                        return (
                            <g key={`grid-${i}`}>
                                <line
                                    x1={padding.left}
                                    y1={y}
                                    x2={chartWidth - padding.right}
                                    y2={y}
                                    stroke="var(--glass-border)"
                                    strokeDasharray="4 4"
                                    strokeWidth="1"
                                />
                                <text
                                    x={padding.left - 10}
                                    y={y + 4}
                                    textAnchor="end"
                                    className="chart-axis-label"
                                >
                                    {valueKey === 'revenue' ? `₹${tick >= 1000 ? (tick / 1000).toFixed(1) + 'k' : tick}` : tick}
                                </text>
                            </g>
                        );
                    })}

                    {/* Y-Axis Line */}
                    <line
                        x1={padding.left}
                        y1={padding.top}
                        x2={padding.left}
                        y2={chartHeight - padding.bottom}
                        stroke="var(--text-secondary)"
                        strokeWidth="1"
                    />

                    {/* X-Axis Line */}
                    <line
                        x1={padding.left}
                        y1={chartHeight - padding.bottom}
                        x2={chartWidth - padding.right}
                        y2={chartHeight - padding.bottom}
                        stroke="var(--text-secondary)"
                        strokeWidth="1"
                    />

                    {/* Bars */}
                    {data.map((item, i) => {
                        const barH = (item[valueKey] / yMax) * height;
                        const x = padding.left + (i * (width / data.length)) + (gap / 2);
                        const y = chartHeight - padding.bottom - barH;

                        return (
                            <g key={i} className="chart-bar-group">
                                <rect
                                    x={x}
                                    y={y}
                                    width={barWidth}
                                    height={barH}
                                    rx="4"
                                    fill={`url(#grad-${valueKey})`}
                                    className="chart-bar"
                                />
                                {/* Value on hover/top */}
                                <text
                                    x={x + barWidth / 2}
                                    y={y - 5}
                                    textAnchor="middle"
                                    className="chart-value"
                                >
                                    {valueKey === 'revenue' ? `₹${item[valueKey]}` : item[valueKey]}
                                </text>
                                {/* X-Axis Label */}
                                <text
                                    x={x + barWidth / 2}
                                    y={chartHeight - padding.bottom + 20}
                                    textAnchor="middle"
                                    className="chart-axis-label truncate"
                                    style={{ fontSize: '10px' }}
                                >
                                    {item[labelKey].length > 10 ? item[labelKey].substring(0, 8) + '..' : item[labelKey]}
                                </text>
                                <title>{`${item[labelKey]}: ${valueKey === 'revenue' ? '₹' : ''}${item[valueKey]}`}</title>
                            </g>
                        );
                    })}
                </svg>
            </div>
        );
    };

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
                        <h1>Welcome back, {user?.name}!</h1>
                        <p className="user-role">{isOrganizer ? 'Event Organizer' : 'Event Attendee'}</p>
                    </div>
                    {isOrganizer && (
                        <Link to="/organizer/create-event" className="create-event-btn">
                            <button className="btn btn-primary btn-medium">+ Create Event</button>
                        </Link>
                    )}
                </div>

                {isOrganizer ? (
                    // Organizer Dashboard - Analytics Focused
                    <div className="dashboard-content">
                        {/* Analytics Section */}
                        {analytics && (
                            <div className="analytics-section">
                                <h2>Analytics Overview</h2>
                                <div className="analytics-grid">
                                    <div className="stat-card glass-card">
                                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)' }}>
                                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div className="stat-details">
                                            <p className="stat-label">Total Events</p>
                                            <h3 className="stat-value">{analytics.totalEvents}</h3>
                                            <span className="stat-badge">{analytics.activeEvents} active</span>
                                        </div>
                                    </div>

                                    <div className="stat-card glass-card">
                                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)' }}>
                                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                                            </svg>
                                        </div>
                                        <div className="stat-details">
                                            <p className="stat-label">Tickets Sold</p>
                                            <h3 className="stat-value">{analytics.totalTicketsSold}</h3>
                                            <span className="stat-badge">All time</span>
                                        </div>
                                    </div>

                                    <div className="stat-card glass-card">
                                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}>
                                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div className="stat-details">
                                            <p className="stat-label">Total Revenue</p>
                                            <h3 className="stat-value">₹{analytics.totalRevenue.toLocaleString()}</h3>
                                            <span className="stat-badge">Earnings</span>
                                        </div>
                                    </div>

                                    <div className="stat-card glass-card">
                                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)' }}>
                                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                            </svg>
                                        </div>
                                        <div className="stat-details">
                                            <p className="stat-label">Upcoming Events</p>
                                            <h3 className="stat-value">{analytics.upcomingEvents}</h3>
                                            <span className="stat-badge">Scheduled</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="charts-container">
                                    <div className="chart-card glass-card">
                                        <h3>Top Events by Tickets Sold</h3>
                                        {renderChart(analytics.topSellingEvents, 'sold', 'title', '#3B82F6', '#2563EB')}
                                    </div>

                                    <div className="chart-card glass-card">
                                        <h3>Top Events by Revenue</h3>
                                        {renderChart(analytics.topRevenueEvents, 'revenue', 'title', '#10B981', '#059669')}
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="dashboard-actions-footer">
                            <p>Want to manage your events?</p>
                            <Link to="/organizer/events">
                                <button className="btn btn-primary btn-medium">Go to My Events</button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    // User Dashboard
                    <div className="dashboard-content">
                        <h2>My Bookings</h2>
                        {bookings.length > 0 ? (
                            <div className="bookings-list">
                                {bookings.map(booking => (
                                    <div key={booking._id} className="booking-item glass-card">
                                        <img src={booking.event?.image} alt={booking.event?.title} />
                                        <div className="booking-info">
                                            <h3>{booking.event?.title}</h3>
                                            <p className="booking-date">Event Date: {formatDate(booking.event?.date)}</p>
                                            <div className="booking-details">
                                                <span>Tickets: {booking.ticketsBooked}</span>
                                                <span>Amount: ₹{booking.totalAmount}</span>
                                                <span className={`status-badge ${booking.status}`}>{booking.status}</span>
                                            </div>
                                        </div>
                                        <div className="booking-actions">
                                            <button
                                                className="btn btn-primary btn-small"
                                                onClick={() => setSelectedBooking(booking)}
                                            >
                                                View Ticket
                                            </button>
                                            <Link to={`/events/${booking.event?._id}`}>
                                                <button className="btn btn-secondary btn-small">View Event</button>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <p>You haven't booked any events yet</p>
                                <Link to="/events">
                                    <button className="btn btn-primary btn-medium">Explore Events</button>
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {selectedBooking && (
                <ViewTicketModal
                    booking={selectedBooking}
                    onClose={() => setSelectedBooking(null)}
                />
            )}
        </div>
    );
};

export default Dashboard;
