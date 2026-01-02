import { QRCodeSVG } from 'qrcode.react';
import './ViewTicketModal.css';

const ViewTicketModal = ({ booking, onClose }) => {
    if (!booking) return null;

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const downloadQRCode = () => {
        const svg = document.getElementById('qr-code');
        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            const pngFile = canvas.toDataURL('image/png');

            const downloadLink = document.createElement('a');
            downloadLink.download = `ZenPass-Ticket-${booking.ticketCode}.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
        };

        img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content ticket-modal" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="ticket-header">
                    <h2>🎫 Your Ticket</h2>
                    <p className="ticket-subtitle">Present this QR code at the event</p>
                </div>

                <div className="ticket-body">
                    <div className="qr-code-container">
                        <QRCodeSVG
                            id="qr-code"
                            value={booking.ticketCode}
                            size={240}
                            level="H"
                            includeMargin={true}
                        />
                    </div>

                    <div className="ticket-code-display">
                        <span className="code-label">Ticket Code</span>
                        <span className="code-value">{booking.ticketCode}</span>
                    </div>

                    <div className="ticket-details">
                        <div className="detail-item">
                            <span className="detail-label">Event</span>
                            <span className="detail-value">{booking.event?.title}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Date & Time</span>
                            <span className="detail-value">{formatDate(booking.event?.date)}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Location</span>
                            <span className="detail-value">{booking.event?.location}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Tickets</span>
                            <span className="detail-value">{booking.ticketsBooked} {booking.ticketsBooked > 1 ? 'Tickets' : 'Ticket'}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Amount Paid</span>
                            <span className="detail-value">₹{booking.totalAmount}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Status</span>
                            <span className={`status-badge ${booking.status}`}>{booking.status}</span>
                        </div>
                    </div>
                </div>

                <div className="ticket-actions">
                    <button className="btn btn-secondary btn-medium" onClick={downloadQRCode}>
                        Download QR Code
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ViewTicketModal;
