import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import TourCard from "../components/TourCard";
import { useAuth } from "../context/useAuth";
import { useToast } from "../context/useToast";
import { formatDisplayDate, getDateInputValue, getTodayInputValue } from "../utils/date";
import getApiError from "../utils/getApiError";
import { getTourLocationNames } from "../utils/tourLocations";

const Tours = () => {
    const navigate = useNavigate();
    const { userInfo } = useAuth();
    const { showToast } = useToast();
    const [tours, setTours] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTour, setSelectedTour] = useState(null);
    const [travelers, setTravelers] = useState(1);
    const [travelDate, setTravelDate] = useState(getTodayInputValue());
    const [saving, setSaving] = useState(false);
    const [filters, setFilters] = useState({
        search: "",
        location: "",
        minPrice: "",
        maxPrice: "",
        duration: ""
    });

    useEffect(() => {
        const loadTours = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams();
                Object.entries(filters).forEach(([key, value]) => {
                    if (value) params.set(key, value);
                });

                const { data } = await api.get(`/tours?${params.toString()}`);
                setTours(data);
            } catch (error) {
                showToast({
                    title: "Could not load tours",
                    message: getApiError(error, "Please refresh and try again."),
                    type: "error"
                });
            } finally {
                setLoading(false);
            }
        };

        loadTours();
    }, [filters, showToast]);

    const locations = useMemo(
        () => [...new Set(tours.flatMap((tour) => getTourLocationNames(tour)))],
        [tours]
    );

    const handleBook = async (tour) => {
        if (!userInfo) {
            showToast({
                title: "Login required",
                message: "Please sign in to complete your booking.",
                type: "info"
            });
            return;
        }

        setSelectedTour(tour);
        setTravelDate(getDateInputValue(tour.startDate) || getTodayInputValue());
    };

    const confirmBooking = async () => {
        if (!selectedTour) return;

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
            await api.post("/bookings", { tourId: selectedTour._id, travelers, travelDate });
            setSelectedTour(null);
            showToast({
                title: "Booking created",
                message: "Your tour was added as pending. Complete payment from My Bookings.",
                type: "success"
            });
            navigate("/my-bookings");
        } catch (error) {
            showToast({
                title: "Booking failed",
                message: getApiError(error, "Unable to create your booking."),
                type: "error"
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <PageHero
                title="Top Tours"
                description="Discover curated tours and experiences across Sri Lanka with flexible booking options."
            />

            <section className="section">
                <div className="container">
                    <SectionHeader
                        eyebrow="Tour Search"
                        title="Find the right itinerary for your travel style"
                        description={`${tours.length} tours currently available`}
                    />

                    <div className="filter-panel">
                        <input
                            type="text"
                            placeholder="Search tour title"
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        />
                        <select
                            value={filters.location}
                            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                        >
                            <option value="">All Destinations</option>
                            {locations.map((location) => (
                                <option key={location} value={location}>{location}</option>
                            ))}
                        </select>
                        <input
                            type="number"
                            placeholder="Min price"
                            value={filters.minPrice}
                            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                        />
                        <input
                            type="number"
                            placeholder="Max price"
                            value={filters.maxPrice}
                            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                        />
                        <input
                            type="text"
                            placeholder="Duration e.g. 5 Days"
                            value={filters.duration}
                            onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
                        />
                    </div>

                    {selectedTour ? (
                        <div className="booking-confirmation">
                            <div>
                                <span className="section-kicker">Reserve Your Tour</span>
                                <h3>{selectedTour.title}</h3>
                                {selectedTour.startDate ? (
                                    <p className="meta-line">Start date: {formatDisplayDate(selectedTour.startDate)}</p>
                                ) : null}
                                <p>{getTourLocationNames(selectedTour).join(" • ")}</p>
                            </div>
                            <div className="confirmation-controls">
                                <input
                                    type="number"
                                    min="1"
                                    value={travelers}
                                    onChange={(e) => setTravelers(Number(e.target.value) || 1)}
                                />
                                <input
                                    type="date"
                                    min={getTodayInputValue()}
                                    value={getDateInputValue(selectedTour.startDate) || travelDate}
                                    onChange={(e) => setTravelDate(e.target.value)}
                                    disabled={Boolean(selectedTour.startDate)}
                                />
                                <button type="button" className="btn" onClick={confirmBooking} disabled={saving}>
                                    {saving ? "Saving..." : `Book $${selectedTour.price * travelers}`}
                                </button>
                                <button type="button" className="btn btn-outline secondary-btn" onClick={() => setSelectedTour(null)}>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : null}

                    {loading ? (
                        <LoadingState title="Loading tours" description="Preparing curated itineraries and pricing." />
                    ) : tours.length === 0 ? (
                        <EmptyState title="No tours matched your filters" description="Try broadening your search or reducing the filter range." />
                    ) : (
                        <div className="grid-3">
                            {tours.map((tour) => (
                                <TourCard key={tour._id} tour={tour} onBook={handleBook} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default Tours;
