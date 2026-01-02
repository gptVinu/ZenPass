import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventService } from '../../services/eventService';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import '../organizer/CreateEvent.css';

const EditEvent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');
    const [showCustomCategory, setShowCustomCategory] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Music',
        customCategory: '',
        date: '',
        location: '',
        image: '',
        totalTickets: '',
        price: '',
        highlights: []
    });

    const categories = ['Music', 'Sports', 'Arts', 'Technology', 'Business', 'Food', 'Other'];

    useEffect(() => {
        fetchEvent();
    }, [id]);

    const fetchEvent = async () => {
        try {
            const data = await eventService.getEventById(id);

            // Check if category is custom
            const isCustomCategory = !categories.includes(data.category);

            // Format date for datetime-local input (YYYY-MM-DDTHH:mm)
            const dateObj = new Date(data.date);
            const formattedDate = new Date(dateObj.getTime() - (dateObj.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);

            setFormData({
                title: data.title,
                description: data.description,
                category: isCustomCategory ? 'Other' : data.category,
                customCategory: isCustomCategory ? data.category : '',
                date: formattedDate,
                location: data.location,
                image: data.image,
                totalTickets: data.totalTickets,
                price: data.price,
                highlights: data.highlights || []
            });

            setShowCustomCategory(isCustomCategory);
        } catch (err) {
            setError('Failed to load event');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSaving(true);

        try {
            const updateData = {
                ...formData,
                category: formData.category === 'Other' ? formData.customCategory : formData.category
            };
            delete updateData.customCategory;

            await eventService.updateEvent(id, updateData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update event');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
            return;
        }

        setError('');
        setDeleting(true);

        try {
            await eventService.deleteEvent(id);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete event');
        } finally {
            setDeleting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'category') {
            setShowCustomCategory(value === 'Other');
            if (value !== 'Other') {
                setFormData({ ...formData, category: value, customCategory: '' });
            } else {
                setFormData({ ...formData, category: value });
            }
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleHighlightsUpload = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            const newHighlights = [];
            let filesProcessed = 0;

            files.forEach((file) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const mediaType = file.type.startsWith('image') ? 'image' : 'video';
                    newHighlights.push({
                        type: mediaType,
                        url: reader.result
                    });
                    filesProcessed++;

                    if (filesProcessed === files.length) {
                        setFormData({
                            ...formData,
                            highlights: [...formData.highlights, ...newHighlights]
                        });
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeHighlight = (index) => {
        const updatedHighlights = formData.highlights.filter((_, i) => i !== index);
        setFormData({ ...formData, highlights: updatedHighlights });
    };

    if (loading) {
        return (
            <div className="loading-container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Loader size="large" />
            </div>
        );
    }

    return (
        <div className="create-event-page">
            <div className="container">
                <div className="create-event-header">
                    <h1>Edit Event</h1>
                    <p>Update your event details</p>
                </div>

                <div className="create-event-card glass-card">
                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit} className="event-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Event Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="e.g., Summer Music Festival 2024"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Description *</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe your event..."
                                rows="4"
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Category *</label>
                                <select name="category" value={formData.category} onChange={handleChange} required>
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            {showCustomCategory && (
                                <div className="form-group">
                                    <label>Custom Category *</label>
                                    <input
                                        type="text"
                                        name="customCategory"
                                        value={formData.customCategory}
                                        onChange={handleChange}
                                        placeholder="Enter custom category"
                                        required
                                    />
                                </div>
                            )}

                            <div className="form-group">
                                <label>Event Date & Time *</label>
                                <input
                                    type="datetime-local"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Location *</label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="e.g., Central Park, New York"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Event Image</label>
                            <div className="image-upload-section">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="file-input"
                                    id="imageUpload"
                                />
                                <label htmlFor="imageUpload" className="file-upload-label">
                                    📁 Upload Image
                                </label>
                                <span className="or-divider">OR</span>
                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    placeholder="https://example.com/image.jpg"
                                    className="url-input"
                                />
                            </div>
                            {formData.image && (
                                <div className="image-preview">
                                    <img src={formData.image} alt="Preview" />
                                </div>
                            )}
                            <small>Upload an image or provide a URL</small>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Total Tickets *</label>
                                <input
                                    type="number"
                                    name="totalTickets"
                                    value={formData.totalTickets}
                                    onChange={handleChange}
                                    placeholder="e.g., 500"
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Ticket Price (₹) *</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="e.g., 25.00"
                                    min="0"
                                    step="0.01"
                                    required
                                />
                                <small>Set to 0 for free events</small>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Event Highlights (Images & Videos)</label>
                            <div className="highlights-upload-section">
                                <input
                                    type="file"
                                    accept="image/*,video/*"
                                    multiple
                                    onChange={handleHighlightsUpload}
                                    className="file-input"
                                    id="highlightsUpload"
                                />
                                <label htmlFor="highlightsUpload" className="file-upload-label">
                                    📁 Upload Media Files
                                </label>
                            </div>
                            {formData.highlights.length > 0 && (
                                <div className="highlights-preview-grid">
                                    {formData.highlights.map((highlight, index) => (
                                        <div key={index} className="highlight-preview-item">
                                            {highlight.type === 'image' ? (
                                                <img src={highlight.url} alt={`Highlight ${index + 1}`} />
                                            ) : (
                                                <video src={highlight.url} controls />
                                            )}
                                            <button
                                                type="button"
                                                className="remove-highlight-btn"
                                                onClick={() => removeHighlight(index)}
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                            <small>Upload images and videos to showcase event highlights</small>
                        </div>

                        <div className="form-actions">
                            <div className="form-actions-left">
                                <Button
                                    type="button"
                                    variant="danger"
                                    onClick={handleDelete}
                                    disabled={deleting || saving}
                                >
                                    {deleting ? <Loader size="small" color="white" /> : 'Delete Event'}
                                </Button>
                            </div>
                            <div className="form-actions-right">
                                <Button type="button" variant="secondary" onClick={() => navigate('/dashboard')}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary" size="large" disabled={saving || deleting}>
                                    {saving ? <Loader size="small" color="white" /> : 'Update Event'}
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditEvent;
