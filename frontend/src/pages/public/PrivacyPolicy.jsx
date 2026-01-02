import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
    return (
        <div className="legal-page">
            <div className="container">
                <div className="legal-header">
                    <h1>Privacy Policy</h1>
                    <p className="last-updated">Last updated: December 31, 2025</p>
                </div>

                <div className="legal-content glass-card">
                    <section>
                        <h2>1. Information We Collect</h2>
                        <p>
                            At ZenPass, we collect information that you provide directly to us when you create an account,
                            book tickets, or interact with our platform. This includes:
                        </p>
                        <ul>
                            <li>Personal information (name, email address, phone number)</li>
                            <li>Payment information (processed securely through our payment partners)</li>
                            <li>Event preferences and booking history</li>
                            <li>Device and usage information</li>
                        </ul>
                    </section>

                    <section>
                        <h2>2. How We Use Your Information</h2>
                        <p>We use the information we collect to:</p>
                        <ul>
                            <li>Process ticket bookings and payments</li>
                            <li>Send you booking confirmations and event updates</li>
                            <li>Improve our services and user experience</li>
                            <li>Prevent fraud and ensure platform security</li>
                            <li>Communicate promotions and events (with your consent)</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. Information Sharing</h2>
                        <p>
                            We do not sell your personal information. We may share your information with:
                        </p>
                        <ul>
                            <li>Event organizers (limited to booking details)</li>
                            <li>Payment processors (for secure transactions)</li>
                            <li>Service providers who assist our operations</li>
                            <li>Law enforcement when required by law</li>
                        </ul>
                    </section>

                    <section>
                        <h2>4. Data Security</h2>
                        <p>
                            We implement industry-standard security measures to protect your personal information.
                            However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </section>

                    <section>
                        <h2>5. Your Rights</h2>
                        <p>You have the right to:</p>
                        <ul>
                            <li>Access your personal data</li>
                            <li>Request correction of inaccurate data</li>
                            <li>Request deletion of your data</li>
                            <li>Opt-out of marketing communications</li>
                            <li>Export your data</li>
                        </ul>
                    </section>

                    <section>
                        <h2>6. Contact Us</h2>
                        <p>
                            If you have any questions about this Privacy Policy, please contact us at:
                        </p>
                        <p className="contact-info">
                            Email: privacy@zenpass.com<br />
                            Address: 123 Event Street, City, State, ZIP
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
