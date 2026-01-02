import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';
import './Navbar.css';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setMobileMenuOpen(false);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
                        <span className="logo-text gradient-text">ZenPass</span>
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <div className={`navbar-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                        <Link to="/events" className="nav-link" onClick={closeMobileMenu}>Events</Link>

                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="nav-link" onClick={closeMobileMenu}>Dashboard</Link>
                                {user?.role === 'organizer' && (
                                    <>
                                        <Link to="/organizer/events" className="nav-link" onClick={closeMobileMenu}>My Events</Link>
                                        <Link to="/organizer/verify-ticket" className="nav-link" onClick={closeMobileMenu}>Verify Ticket</Link>
                                    </>
                                )}
                                <div className="nav-user">
                                    <Link to="/profile" className="user-name">
                                        {user?.name}
                                    </Link>
                                    <Button variant="secondary" size="small" onClick={handleLogout}>
                                        Logout
                                    </Button>
                                </div>
                            </>
                        ) : (
                            <div className="nav-actions">
                                <Link to="/login" onClick={closeMobileMenu}>
                                    <Button variant="secondary" size="small">Login</Button>
                                </Link>
                                <Link to="/register" onClick={closeMobileMenu}>
                                    <Button variant="primary" size="small">Sign Up</Button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
