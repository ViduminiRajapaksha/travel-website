import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import MotionButton from "../components/MotionButton";
import PageHero from "../components/PageHero";
import { useToast } from "../context/useToast";
import { formatDisplayDate } from "../utils/date";
import getApiError from "../utils/getApiError";
import { getTourLocationNames } from "../utils/tourLocations";

const MyBookings = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        try {
            const { data } = await api.get("/bookings/my");
            setBookings(data);
        } catch (error) {
            showToast({
                title: "Could not load bookings",
                message: getApiError(error, "Please try again later."),
                type: "error"
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, [showToast]);

    const requestDeletion = async (bookingId) => {
        const confirmed = window.confirm("Send this booking to admin for deletion approval?");
        if (!confirmed) return;

        try {
            await api.put(`/bookings/${bookingId}/request-delete`);
            await fetchBookings();
            showToast({
                title: "Deletion requested",
                message: "Your request was sent to the admin for approval.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Could not request deletion",
                message: getApiError(error, "Please try again."),
                type: "error"
            });
        }
    };

    const stats = useMemo(() => ({
        total: bookings.length,
        confirmed: bookings.filter((item) => item.status === "confirmed").length,
        pending: bookings.filter((item) => item.status === "pending").length,
        cancelled: bookings.filter((item) => item.status === "cancelled").length
    }), [bookings]);

    return (
        <>
            <PageHero
                title="My Bookings"
                description="View and manage your tour bookings, payments, and travel details."
            />

            <section className="section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card"><span>Total Bookings</span><strong>{stats.total}</strong></div>
                        <div className="stat-card"><span>Confirmed</span><strong>{stats.confirmed}</strong></div>
                        <div className="stat-card"><span>Pending</span><strong>{stats.pending}</strong></div>
                        <div className="stat-card"><span>Cancelled</span><strong>{stats.cancelled}</strong></div>
                    </div>

                    {loading ? (
                        <LoadingState title="Loading your bookings" description="Reviewing your latest reservations and travel details." />
                    ) : bookings.length === 0 ? (
                        <EmptyState title="No bookings yet" description="Browse tours and reserve your first journey when you're ready." />
                    ) : (
                        <div className="grid-2">
                            {bookings.map((booking) => (
                                <div className="card" key={booking._id}>
                                    <div className="card-body">
                                        <div className="card-topline">
                                            <span className={`pill pill-${booking.status}`}>{booking.status}</span>
                                            <span className={`pill pill-${booking.paymentStatus || "unpaid"}`}>{booking.paymentStatus || "unpaid"}</span>
                                            {booking.deleteRequestStatus === "requested" ? (
                                                <span className="pill">delete requested</span>
                                            ) : null}
                                        </div>
                                        <h3>{booking.tour?.title}</h3>
                                        <p className="meta-line">{getTourLocationNames(booking.tour).join(" • ")}</p>
                                        <div className="tour-meta-grid">
                                            <span>{booking.travelers} travelers</span>
                                            <span>${booking.totalPrice}</span>
                                            <span>{booking.travelDate ? formatDisplayDate(booking.travelDate) : booking.tour?.duration}</span>
                                        </div>
                                        <div className="card-actions">
                                            {booking.paymentStatus !== "paid" && booking.status !== "cancelled" ? (
                                                <MotionButton className="btn small" onClick={() => navigate(`/my-bookings/${booking._id}/pay`)}>
                                                    Pay Now
                                                </MotionButton>
                                            ) : null}
                                            {booking.deleteRequestStatus !== "requested" ? (
                                                <MotionButton className="btn btn-outline secondary-btn small" onClick={() => requestDeletion(booking._id)}>
                                                    Delete Booking
                                                </MotionButton>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default MyBookings;
