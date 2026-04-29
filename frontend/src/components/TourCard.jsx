import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MotionButton from "./MotionButton";
import RatingStars from "./RatingStars";
import { getTourLocationNames } from "../utils/tourLocations";

const TourCard = ({ tour, onBook }) => {
    const MotionDiv = motion.div;
    const locationNames = getTourLocationNames(tour);

    return (
        <MotionDiv className="tour-card" whileHover={{ y: -8 }} transition={{ duration: 0.25 }}>
            <div className="card-body">
                <div className="card-topline">
                    <span className="pill">Top Tour</span>
                    <RatingStars rating={5} />
                </div>
                <h3>{tour.title}</h3>
                <p className="meta-line">{locationNames.join(" • ")}</p>
                <p className="muted">{tour.description.slice(0, 96)}...</p>
                <div className="tour-meta-grid">
                    <span>{tour.duration}</span>
                    <span>${tour.price}</span>
                    <span>{locationNames[0] || "Sri Lanka"}</span>
                </div>
                <div className="card-actions">
                    <Link to={`/tours/${tour._id}`} className="btn btn-outline small secondary-btn">Details</Link>
                    <MotionButton className="btn small" onClick={() => onBook(tour)}>
                        Book Now
                    </MotionButton>
                </div>
            </div>
        </MotionDiv>
    );
};

export default TourCard;
