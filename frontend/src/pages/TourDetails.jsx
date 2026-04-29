import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import LoadingState from "../components/LoadingState";
import MotionButton from "../components/MotionButton";
import RatingStars from "../components/RatingStars";
import { useAuth } from "../context/useAuth";
import { useToast } from "../context/useToast";
import { formatDisplayDate, getDateInputValue, getTodayInputValue } from "../utils/date";
import getApiError from "../utils/getApiError";
import { isFavorite, toggleFavorite } from "../utils/favorites";
import { getPrimaryTourLocation, getTourLocationNames } from "../utils/tourLocations";

const TourDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { userInfo } = useAuth();
    const { showToast } = useToast();
    const [tour, setTour] = useState(null);
    const [travelers, setTravelers] = useState(2);
    const [travelDate, setTravelDate] = useState("");
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
    const [reviewSaving, setReviewSaving] = useState(false);

    useEffect(() => {
        const loadTour = async () => {
            try {
                const { data } = await api.get(`/tours/${id}`);
                setTour(data);
                setTravelDate(getDateInputValue(data.startDate) || getTodayInputValue());
                setSaved(isFavorite(id));
            } catch (error) {
                showToast({
                    title: "Tour unavailable",
                    message: getApiError(error, "We could not load this tour right now."),
                    type: "error"
                });
            }
        };

        loadTour();
    }, [id, showToast]);

    const total = useMemo(() => (tour ? travelers * tour.price : 0), [tour, travelers]);
    const hasReviewed = useMemo(
        () => Boolean(tour?.reviews?.some((review) => review.user?._id === userInfo?._id || review.user === userInfo?._id)),
        [tour, userInfo]
    );

    const handleSave = () => {
        toggleFavorite(id);
        setSaved((current) => !current);
        showToast({
            title: saved ? "Removed from wishlist" : "Saved to wishlist",
            message: saved ? "This tour has been removed from your saved list." : "You can review saved places from your browser storage.",
            type: "success"
        });
    };

    const handleBook = async () => {
        if (!userInfo) {
            navigate("/login");
            return;
        }

        if (!travelDate) {
            showToast({
                title: "Choose a travel date",
                message: "Please select your travel date before booking.",
                type: "info"
            });
            return;
        }

        setSaving(true);
        try {
            await api.post("/bookings", { tourId: id, travelers, travelDate });
            showToast({
                title: "Booking created",
                message: "Your tour was added as pending. Complete payment from My Bookings.",
                type: "success"
            });
            navigate("/my-bookings");
        } catch (error) {
            showToast({
                title: "Booking failed",
                message: getApiError(error, "We could not create the booking."),
                type: "error"
            });
        } finally {
            setSaving(false);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();

        if (!userInfo) {
            navigate("/login");
            return;
        }

        setReviewSaving(true);
        try {
            const { data } = await api.post(`/tours/${id}/reviews`, reviewForm);
            setTour(data);
            setReviewForm({ rating: 5, comment: "" });
            showToast({
                title: "Review submitted",
                message: "Thank you for sharing your travel feedback.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Review failed",
                message: getApiError(error, "We could not submit your review."),
                type: "error"
            });
        } finally {
            setReviewSaving(false);
        }
    };

    if (!tour) {
        return <LoadingState title="Loading tour details" description="Preparing itinerary highlights and booking information." />;
    }

    const itinerary = tour.itinerary || [];
    const includes = tour.includes || [];
    const excludes = tour.excludes || [];
    const reviews = tour.reviews || [];
    const locationNames = getTourLocationNames(tour);
    const primaryLocation = getPrimaryTourLocation(tour);
    const fixedStartDate = getDateInputValue(tour.startDate);

    return (
        <>
            <section className="section detail-shell">
                <div className="container details-layout">
                    <div className="details-gallery">
                        <img src={primaryLocation?.image} alt={tour.title} className="details-image" />
                    </div>

                    <div className="details-panel">
                        <div className="card-topline">
                            <span className="pill">Curated Tour</span>
                            <button type="button" className="wishlist-button" onClick={handleSave}>
                                {saved ? "Saved" : "Save"}
                            </button>
                        </div>
                        <h1>{tour.title}</h1>
                        <p className="meta-line">{locationNames.join(" • ")}</p>
                        <RatingStars rating={tour.rating || 4.9} />
                        <p className="meta-line">{tour.numReviews || reviews.length} traveler reviews</p>
                        <p className="details-copy">{tour.description}</p>

                        <div className="tour-meta-grid tour-meta-grid-large">
                            <span>{tour.duration}</span>
                            <span>${tour.price} per traveler</span>
                            <span>{locationNames.join(" • ")}</span>
                        </div>

                        {tour.startDate ? (
                            <p className="meta-line">Start date: {formatDisplayDate(tour.startDate)}</p>
                        ) : null}

                        <div className="booking-card">
                            <div>
                                <p className="booking-summary-label">Travelers</p>
                                <input
                                    type="number"
                                    min="1"
                                    value={travelers}
                                    onChange={(e) => setTravelers(Number(e.target.value) || 1)}
                                />
                            </div>
                            <div>
                                <p className="booking-summary-label">Travel Date</p>
                                <input
                                    type="date"
                                    min={getTodayInputValue()}
                                    value={fixedStartDate || travelDate}
                                    onChange={(e) => setTravelDate(e.target.value)}
                                    disabled={Boolean(fixedStartDate)}
                                />
                            </div>
                            <div>
                                <p className="booking-summary-label">Total</p>
                                <strong className="booking-total">${total}</strong>
                            </div>
                            <div className="card-actions">
                                <MotionButton type="button" className="btn" onClick={handleBook} disabled={saving}>
                                    {saving ? "Saving..." : "Book Now"}
                                </MotionButton>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container split-panel">
                    {includes.length ? (
                        <div className="info-box detail-section">
                            <h3>What is Included</h3>
                            <ul className="detail-list">
                                {includes.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ) : null}

                    {excludes.length ? (
                        <div className="info-box detail-section">
                            <h3>What is Excluded</h3>
                            <ul className="detail-list">
                                {excludes.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ) : null}
                </div>
            </section>

            {itinerary.length ? (
                <section className="section section-soft">
                    <div className="container">
                        <div className="section-heading">
                            <span className="section-kicker">Itinerary</span>
                            <h2>Planned experience</h2>
                        </div>

                        <div className="faq-grid">
                            {itinerary.map((step, index) => (
                                <article key={`${step}-${index}`} className="faq-card">
                                    <h3>Step {index + 1}</h3>
                                    <p>{step}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}

            <section className="section">
                <div className="container">
                    <div className="section-heading">
                        <span className="section-kicker">Reviews And Ratings</span>
                        <h2>Traveler impressions</h2>
                    </div>

                    <div className="split-panel review-layout">
                        <div className="stack-panel">
                            {reviews.length ? reviews.map((review) => (
                                <article key={review._id} className="info-box review-card">
                                    <div className="review-meta">
                                        <div>
                                            <h3>{review.name}</h3>
                                            <p className="meta-line">
                                                {new Date(review.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <RatingStars rating={review.rating} />
                                    </div>
                                    <p>{review.comment}</p>
                                </article>
                            )) : (
                                <article className="info-box review-card">
                                    <h3>No reviews yet</h3>
                                    <p>Be the first traveler to rate this tour and help future guests choose confidently.</p>
                                </article>
                            )}
                        </div>

                        <form className="info-box review-form" onSubmit={handleReviewSubmit}>
                            <h3>Leave a review</h3>
                            <p className="muted">
                                Share your rating and experience after exploring this itinerary.
                            </p>
                            <select
                                value={reviewForm.rating}
                                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                                disabled={hasReviewed}
                            >
                                <option value="5">5 Stars</option>
                                <option value="4">4 Stars</option>
                                <option value="3">3 Stars</option>
                                <option value="2">2 Stars</option>
                                <option value="1">1 Star</option>
                            </select>
                            <textarea
                                placeholder="Write your review about the planning, guides, comfort, and overall travel experience."
                                value={reviewForm.comment}
                                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                disabled={hasReviewed}
                            />
                            <MotionButton
                                className="btn"
                                type="submit"
                                disabled={reviewSaving || hasReviewed}
                            >
                                {hasReviewed ? "Review Already Added" : reviewSaving ? "Submitting..." : "Submit Review"}
                            </MotionButton>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default TourDetails;
