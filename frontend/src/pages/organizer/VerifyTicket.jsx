import { useState } from 'react';
import { ticketService } from '../../services/ticketService';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import jsQR from 'jsqr'; // Import jsQR
import './VerifyTicket.css';

const VerifyTicket = () => {
    const [ticketCode, setTicketCode] = useState('');
    const [verifying, setVerifying] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [verificationMethod, setVerificationMethod] = useState('code'); // 'code' or 'qr'
    const [qrImage, setQrImage] = useState(null);

    const handleVerify = async (e) => {
        e.preventDefault();
        setError('');
        setResult(null);
        setVerifying(true);

        try {
            const data = await ticketService.verifyTicket(ticketCode);
            setResult(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to verify ticket');
        } finally {
            setVerifying(false);
        }
    };

    const handleQrUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setError('');
        setResult(null);
        setVerifying(true);
        setQrImage(null);

        try {
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setQrImage(reader.result);
            };
            reader.readAsDataURL(file);

            // Read QR code from image
            const img = new Image();
            img.onload = async () => {
                try {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx.drawImage(img, 0, 0);

                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

                    // Use jsQR to decode
                    const code = jsQR(imageData.data, imageData.width, imageData.height);

                    if (code) {
                        // QR Code detected! Verify it.
                        // Assuming code.data contains the ticket code (e.g. "ZENPASS-...")
                        const ticketCode = code.data;

                        try {
                            const data = await ticketService.verifyTicket(ticketCode);
                            setResult(data);
                        } catch (err) {
                            setError('Invalid ticket code found in QR: ' + ticketCode);
                        }
                    } else {
                        setError('No QR code detected in the image. Please upload a clearer image.');
                    }
                    setVerifying(false);

                } catch (err) {
                    console.error(err);
                    setError('Failed to process QR code image.');
                    setVerifying(false);
                }
            };
            img.onerror = () => {
                setError('Failed to load image. Please try again.');
                setVerifying(false);
            };
            img.src = URL.createObjectURL(file);
        } catch (err) {
            setError('Failed to process QR code. Please try again.');
            setVerifying(false);
        }
    };

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <div className="verify-ticket-page">
            <div className="container">
                <div className="verify-header">
                    <h1>Verify Ticket</h1>
                    <p>Enter the ticket code to verify booking authenticity</p>
                </div>

                <div className="verify-card glass-card">
                    {/* Verification Method Toggle */}
                    <div className="verification-tabs">
                        <button
                            className={`tab-button ${verificationMethod === 'code' ? 'active' : ''}`}
                            onClick={() => setVerificationMethod('code')}
                        >
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Ticket Code
                        </button>
                        <button
                            className={`tab-button ${verificationMethod === 'qr' ? 'active' : ''}`}
                            onClick={() => setVerificationMethod('qr')}
                        >
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            QR Code
                        </button>
                    </div>

                    {verificationMethod === 'code' ? (
                        <form onSubmit={handleVerify} className="verify-form">
                            <div className="form-group">
                                <label>Ticket Code</label>
                                <input
                                    type="text"
                                    value={ticketCode}
                                    onChange={(e) => setTicketCode(e.target.value.toUpperCase())}
                                    placeholder="ZENPASS-XXXXX-XXXX"
                                    required
                                    className="ticket-input"
                                />
                                <small>Enter the code from the attendee's ticket</small>
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                size="large"
                                fullWidth
                                disabled={verifying || !ticketCode}
                            >
                                {verifying ? <Loader size="small" color="white" /> : 'Verify Ticket'}
                            </Button>
                        </form>
                    ) : (
                        <div className="qr-upload-section">
                            <div className="form-group">
                                <label>Upload QR Code Image</label>
                                <div className="qr-upload-area">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleQrUpload}
                                        className="file-input"
                                        id="qrUpload"
                                    />
                                    <label htmlFor="qrUpload" className="qr-upload-label">
                                        <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                        </svg>
                                        <span>Click to upload QR code image</span>
                                        <small>The ticket will be verified automatically</small>
                                    </label>
                                </div>
                                {qrImage && (
                                    <div className="qr-preview">
                                        <img src={qrImage} alt="QR Code Preview" />
                                        {verifying && (
                                            <div className="qr-processing">
                                                <Loader size="small" color="white" />
                                                <p>Reading QR code...</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                                <small>Upload a clear image of the QR code from the ticket for automatic verification</small>
                            </div>
                        </div>
                    )}

                    {error && (
                        <div className="verification-result error">
                            <div className="result-icon">
                                <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3>Verification Failed</h3>
                            <p>{error}</p>
                        </div>
                    )}

                    {result && result.success && (
                        <div className="verification-result success">
                            <div className="result-icon">
                                <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3>✅ Valid Ticket</h3>
                            <p>{result.message}</p>

                            <div className="booking-details-card">
                                <h4>Booking Details</h4>
                                <div className="details-grid">
                                    <div className="detail-row">
                                        <span className="label">Ticket Code:</span>
                                        <span className="value code">{result.booking.ticketCode}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Status:</span>
                                        <span className={`value status-badge ${result.booking.status}`}>
                                            {result.booking.status}
                                        </span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Attendee:</span>
                                        <span className="value">{result.booking.user.name}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Email:</span>
                                        <span className="value">{result.booking.user.email}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Event:</span>
                                        <span className="value">{result.booking.event.title}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Date:</span>
                                        <span className="value">{formatDate(result.booking.event.date)}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Location:</span>
                                        <span className="value">{result.booking.event.location}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Tickets:</span>
                                        <span className="value">{result.booking.ticketsBooked}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Amount Paid:</span>
                                        <span className="value">₹{result.booking.totalAmount}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="label">Booked On:</span>
                                        <span className="value">{formatDate(result.booking.bookingDate)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VerifyTicket;
