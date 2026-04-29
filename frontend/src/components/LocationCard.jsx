import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { isFavorite } from "../utils/favorites";

const LocationCard = ({ location }) => {
    const MotionDiv = motion.div;

    return (
        <MotionDiv
            className="destination-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.25 }}
        >
            <img src={location.image} alt={location.title} className="card-image" />
            <div className="card-body">
                <div className="card-topline">
                    <span className="pill">{location.category}</span>
                    {isFavorite(location._id) ? <span className="favorite-indicator">Saved</span> : null}
                </div>
                <h3>{location.title}</h3>
                <p className="meta-line">{location.city}, {location.country}</p>
                <p className="muted">{location.description.slice(0, 100)}...</p>
                <div className="card-bottomline">
                    <p className="price">From ${location.priceFrom}</p>
                    <Link to={`/locations/${location._id}`} className="btn small">View Details</Link>
                </div>
            </div>
        </MotionDiv>
    );
};

export default LocationCard;
