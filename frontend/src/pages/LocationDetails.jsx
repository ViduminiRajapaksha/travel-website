import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import LoadingState from "../components/LoadingState";
import RatingStars from "../components/RatingStars";
import { useToast } from "../context/useToast";
import getApiError from "../utils/getApiError";
import { isFavorite, toggleFavorite } from "../utils/favorites";

const LocationDetails = () => {
    const { id } = useParams();
    const { showToast } = useToast();
    const [location, setLocation] = useState(null);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const loadLocation = async () => {
            try {
                const { data } = await api.get(`/locations/${id}`);
                setLocation(data);
                setSaved(isFavorite(id));
            } catch (error) {
                showToast({
                    title: "Destination unavailable",
                    message: getApiError(error, "We could not load this destination."),
                    type: "error"
                });
            }
        };

        loadLocation();
    }, [id, showToast]);

    if (!location) {
        return <LoadingState title="Loading destination details" description="Preparing imagery and travel information." />;
    }

    return (
        <section className="section detail-shell">
            <div className="container details-layout">
                <div className="details-gallery">
                    <img src={location.image} alt={location.title} className="details-image" />
                </div>

                <div className="details-panel">
                    <div className="card-topline">
                        <span className="pill">{location.category}</span>
                        <button
                            type="button"
                            className="wishlist-button"
                            onClick={() => {
                                toggleFavorite(id);
                                setSaved((current) => !current);
                            }}
                        >
                            {saved ? "Saved" : "Save"}
                        </button>
                    </div>
                    <h1>{location.title}</h1>
                    <p className="meta-line">{location.city}, {location.country}</p>
                    <RatingStars rating={location.rating || 4.8} />
                    <p className="details-copy">{location.description}</p>

                    <div className="tour-meta-grid tour-meta-grid-large">
                        <span>From ${location.priceFrom}</span>
                        {location.featured ? <span>Featured destination</span> : null}
                    </div>

                    <div className="booking-card">
                        <div>
                            <p className="booking-summary-label">Travel style</p>
                            <strong className="booking-total">Scenic stays, local culture, and memorable island journeys</strong>
                        </div>
                        <div className="card-actions">
                            <Link to="/tours" className="btn">View Related Tours</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LocationDetails;
