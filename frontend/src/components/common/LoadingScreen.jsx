import { useState, useEffect } from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="loading-screen">
            <div className="loading-content">
                <div className="logo-container">
                    <div className="zen-circle"></div>
                    <h1 className="zen-logo">ZenPass</h1>
                </div>
                <div className="loading-bar">
                    <div className="loading-progress"></div>
                </div>
                <p className="loading-text">Your gateway to incredible events</p>
            </div>
        </div>
    );
};

export default LoadingScreen;
