import './PrivacyPolicy.css';

const TermsOfService = () => {
    return (
        <div className="legal-page">
            <div className="container">
                <div className="legal-header">
                    <h1>Terms of Service</h1>
                    <p className="last-updated">Last updated: December 31, 2025</p>
                </div>

                <div className="legal-content glass-card">
                    <section>
                        <h2>1. Acceptance of Terms</h2>
                        <p>
                            By accessing and using ZenPass, you accept and agree to be bound by the terms and provision
                            of this agreement. If you do not agree to these terms, please do not use our services.
                        </p>
                    </section>

                    <section>
                        <h2>2. Use of Service</h2>
                        <p>You agree to use ZenPass only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                        <ul>
                            <li>Use the service in any way that violates applicable laws or regulations</li>
                            <li>Engage in fraudulent ticket purchases or resales</li>
                            <li>Attempt to gain unauthorized access to our systems</li>
                            <li>Interfere with or disrupt the service</li>
                            <li>Upload malicious code or spam</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. Ticket Bookings</h2>
                        <ul>
                            <li>All ticket sales are final unless the event is cancelled</li>
                            <li>Tickets are non-transferable unless stated otherwise</li>
                            <li>You are responsible for the accuracy of your booking information</li>
                            <li>Additional fees may apply at checkout</li>
                            <li>Event organizers reserve the right to refuse entry</li>
                        </ul>
                    </section>

                    <section>
                        <h2>4. Refunds and Cancellations</h2>
                        <p>
                            Refund policies are determined by event organizers. ZenPass facilitates refunds for cancelled
                            events but is not responsible for organizer policies.
                        </p>
                    </section>

                    <section>
                        <h2>5. User Accounts</h2>
                        <ul>
                            <li>You must provide accurate account information</li>
                            <li>You are responsible for maintaining account security</li>
                            <li>We reserve the right to suspend or terminate accounts</li>
                            <li>One account per user unless authorized</li>
                        </ul>
                    </section>

                    <section>
                        <h2>6. Intellectual Property</h2>
                        <p>
                            All content on ZenPass, including logos, text, graphics, and software, is owned by ZenPass
                            or its licensors and is protected by copyright and intellectual property laws.
                        </p>
                    </section>

                    <section>
                        <h2>7. Limitation of Liability</h2>
                        <p>
                            ZenPass is not liable for any indirect, incidental, special, or consequential damages arising
                            from your use of the service. We are not responsible for event quality, safety, or organizer actions.
                        </p>
                    </section>

                    <section>
                        <h2>8. Contact Us</h2>
                        <p>
                            For questions about these Terms of Service, please contact:
                        </p>
                        <p className="contact-info">
                            Email: legal@zenpass.com<br />
                            Address: 123 Event Street, City, State, ZIP
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
