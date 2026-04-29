const RatingStars = ({ rating = 5 }) => {
    return (
        <div className="rating-stars" aria-label={`${rating} star rating`}>
            {"★★★★★".slice(0, Math.round(rating))}
        </div>
    );
};

export default RatingStars;
