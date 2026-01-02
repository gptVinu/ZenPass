import './Loader.css';

const Loader = ({ size = 'medium', color = 'primary' }) => {
    return (
        <div className={`loader loader-${size} loader-${color}`}>
            <div className="loader-spinner"></div>
        </div>
    );
};

export default Loader;
