const LoadingState = ({ title = "Loading content", description = "Please wait while we prepare your experience." }) => {
    return (
        <div className="status-card">
            <div className="loading-spinner" />
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
};

export default LoadingState;
