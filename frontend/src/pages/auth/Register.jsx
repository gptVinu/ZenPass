import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import './Auth.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'user'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await register(formData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card glass-card">
                    <div className="auth-header">
                        <h1>Join ZenPass</h1>
                        <p>Create an account to start booking events</p>
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="At least 6 characters"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                                minLength={6}
                            />
                        </div>

                        <div className="form-group">
                            <label>I am a...</label>
                            <div className="role-select">
                                <button
                                    type="button"
                                    className={`role-btn ${formData.role === 'user' ? 'active' : ''}`}
                                    onClick={() => setFormData({ ...formData, role: 'user' })}
                                >
                                    <div className="role-icon">🎫</div>
                                    <div className="role-info">
                                        <strong>Event Attendee</strong>
                                        <span>Book tickets for events</span>
                                    </div>
                                </button>
                                <button
                                    type="button"
                                    className={`role-btn ${formData.role === 'organizer' ? 'active' : ''}`}
                                    onClick={() => setFormData({ ...formData, role: 'organizer' })}
                                >
                                    <div className="role-icon">🎤</div>
                                    <div className="role-info">
                                        <strong>Event Organizer</strong>
                                        <span>Create and manage events</span>
                                    </div>
                                </button>
                            </div>
                        </div>

                        <Button type="submit" variant="primary" size="large" fullWidth disabled={loading}>
                            {loading ? <Loader size="small" color="white" /> : 'Create Account'}
                        </Button>
                    </form>

                    <div className="auth-footer">
                        <p>Already have an account? <Link to="/login">Login</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
