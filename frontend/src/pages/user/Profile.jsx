import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/layout/Navbar';
import './Profile.css';

const Profile = () => {
    const { user } = useAuth();

    if (!user) {
        return <div className="loading">Loading profile...</div>;
    }

    // Get initials for avatar
    const getInitials = (name) => {
        return name
            ? name.split(' ').map((n) => n[0]).join('').toUpperCase()
            : 'U';
    };

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-wrapper glass-card">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            {getInitials(user.name)}
                        </div>
                        <h1 className="profile-name">{user.name}</h1>
                        <span className={`profile-role ${user.role}`}>
                            {user.role === 'organizer' ? 'Event Organizer' : 'Standard User'}
                        </span>
                    </div>

                    <div className="profile-details">
                        <div className="detail-item">
                            <label>Email Address</label>
                            <p>{user.email}</p>
                        </div>

                        <div className="detail-item">
                            <label>Account ID</label>
                            <p className="mono">{user.id || user._id}</p>
                        </div>

                        <div className="detail-item">
                            <label>Member Since</label>
                            <p>{new Date().toLocaleDateString()} (Mock Date)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
