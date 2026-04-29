import { useEffect, useState } from "react";
import api from "../../api/axios";
import MotionButton from "../../components/MotionButton";
import { useToast } from "../../context/useToast";
import { formatDisplayDate } from "../../utils/date";
import getApiError from "../../utils/getApiError";

const ManageBookings = () => {
    const { showToast } = useToast();
    const [bookings, setBookings] = useState([]);

    const canConfirmBooking = (booking) =>
        (booking.paymentProvider === "card" && booking.paymentStatus === "paid") ||
        booking.paymentProvider === "cash";

    const fetchBookings = async () => {
        const { data } = await api.get("/bookings");
        setBookings(data);
    };

    useEffect(() => {
        const loadBookings = async () => {
            const { data } = await api.get("/bookings");
            setBookings(data);
        };

        loadBookings();
    }, []);

    const reviewDeletionRequest = async (id, decision) => {
        const actionLabel = decision === "approve" ? "approve and delete" : "reject";
        const confirmed = window.confirm(`Are you sure you want to ${actionLabel} this deletion request?`);
        if (!confirmed) return;

        try {
            await api.put(`/bookings/${id}/delete-request`, { decision });
            fetchBookings();
            showToast({
                title: decision === "approve" ? "Booking deleted" : "Request rejected",
                message: decision === "approve"
                    ? "The booking was removed successfully."
                    : "The deletion request was rejected.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Could not review deletion request",
                message: getApiError(error, "Please try again."),
                type: "error"
            });
        }
    };

    const updateStatus = async (id, status) => {
        const actionLabel = status === "confirmed" ? "confirm" : "cancel";
        const confirmed = window.confirm(`Are you sure you want to ${actionLabel} this booking?`);
        if (!confirmed) return;

        try {
            await api.put(`/bookings/${id}`, { status });
            fetchBookings();
            showToast({
                title: "Booking updated",
                message: `The booking was ${status}.`,
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Could not update booking",
                message: getApiError(error, "Please try again."),
                type: "error"
            });
        }
    };

    return (
        <section className="section">
            <div className="container">
                <h2>Manage Bookings</h2>
                <div className="admin-list-grid">
                    {bookings.map((booking) => (
                        <div className="card management-card" key={booking._id}>
                            <div className="card-body management-card-body">
                                <div className="management-summary">
                                    <h3>{booking.tour?.title}</h3>
                                    <p className="meta-line">{booking.user?.name} · {booking.user?.email}</p>
                                    <div className="management-meta">
                                        <span>{booking.travelers} travelers</span>
                                        <span>${booking.totalPrice}</span>
                                        <span>{booking.travelDate ? formatDisplayDate(booking.travelDate) : "No date"}</span>
                                        <span>{booking.paymentProvider || "not selected"}</span>
                                        <span>{booking.paymentStatus || "unpaid"}</span>
                                        <span>{booking.deleteRequestStatus || "none"}</span>
                                        <span className={`pill pill-${booking.status}`}>{booking.status}</span>
                                    </div>
                                </div>
                                <div className="management-actions">
                                    {booking.deleteRequestStatus === "requested" ? (
                                        <MotionButton
                                            className="btn small danger"
                                            onClick={() => reviewDeletionRequest(booking._id, "approve")}
                                        >
                                            Approve Delete
                                        </MotionButton>
                                    ) : null}
                                    {booking.deleteRequestStatus === "requested" ? (
                                        <MotionButton
                                            className="btn btn-outline secondary-btn small"
                                            onClick={() => reviewDeletionRequest(booking._id, "reject")}
                                        >
                                            Reject Delete
                                        </MotionButton>
                                    ) : null}
                                    <MotionButton
                                        className="btn small"
                                        onClick={() => updateStatus(booking._id, "confirmed")}
                                        disabled={
                                            booking.status === "confirmed" ||
                                            booking.status === "cancelled" ||
                                            !canConfirmBooking(booking)
                                        }
                                    >
                                        Confirm
                                    </MotionButton>
                                    <MotionButton className="btn small danger" onClick={() => updateStatus(booking._id, "cancelled")}>Cancel</MotionButton>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ManageBookings;
