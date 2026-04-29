import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import LoadingState from "../components/LoadingState";
import MotionButton from "../components/MotionButton";
import PageHero from "../components/PageHero";
import { useToast } from "../context/useToast";
import { formatDisplayDate } from "../utils/date";
import getApiError from "../utils/getApiError";
import { getTourLocationNames } from "../utils/tourLocations";

const initialForm = {
    method: "card",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    cashContact: "",
    notes: ""
};

const Payment = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState(initialForm);

    useEffect(() => {
        const loadBooking = async () => {
            try {
                const { data } = await api.get("/bookings/my");
                const currentBooking = data.find((item) => item._id === id);

                if (!currentBooking) {
                    showToast({
                        title: "Booking not found",
                        message: "We could not find that booking in your account.",
                        type: "error"
                    });
                    navigate("/my-bookings");
                    return;
                }

                setBooking(currentBooking);
            } catch (error) {
                showToast({
                    title: "Could not load payment",
                    message: getApiError(error, "Please try again later."),
                    type: "error"
                });
                navigate("/my-bookings");
            } finally {
                setLoading(false);
            }
        };

        loadBooking();
    }, [id, navigate, showToast]);

    const locationLabel = useMemo(
        () => getTourLocationNames(booking?.tour).join(" • "),
        [booking]
    );

    const handleMethodChange = (method) => {
        setForm((current) => ({
            ...current,
            method
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!booking) return;

        if (form.method === "card" && (!form.cardName.trim() || !form.cardNumber.trim() || !form.expiry.trim() || !form.cvv.trim())) {
            showToast({
                title: "Complete payment details",
                message: "Please fill in the card details before confirming payment.",
                type: "info"
            });
            return;
        }

        if (form.method === "cash" && !form.cashContact.trim()) {
            showToast({
                title: "Add a contact number",
                message: "Please provide a contact number for cash payment.",
                type: "info"
            });
            return;
        }

        const reference = form.method === "card"
            ? `${form.cardName.trim()} ${form.cardNumber.slice(-4)}`.trim()
            : form.cashContact.trim();

        try {
            setSaving(true);
            await api.put(`/bookings/${booking._id}/pay`, {
                method: form.method,
                reference,
                notes: form.notes
            });

            showToast({
                title: form.method === "card" ? "Payment completed" : "Cash option selected",
                message: form.method === "card"
                    ? "Your booking is now paid and waiting for admin confirmation."
                    : "Your booking is marked for pay at hotel and waiting for admin confirmation.",
                type: "success"
            });
            navigate("/my-bookings");
        } catch (error) {
            showToast({
                title: "Payment could not be completed",
                message: getApiError(error, "Please review the payment details and try again."),
                type: "error"
            });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <LoadingState title="Loading payment screen" description="Preparing your booking summary and payment options." />;
    }

    if (!booking) {
        return null;
    }

    const isPaid = booking.paymentStatus === "paid";

    return (
        <>
            <PageHero
                title="Payment"
                description="Complete your tour booking payment securely with multiple payment options."
            />

            <section className="section">
                <div className="container split-panel">
                    <div className="info-box">
                        <h3>{booking.tour?.title}</h3>
                        <p className="meta-line">{locationLabel}</p>
                        <div className="tour-meta-grid">
                            <span>{booking.travelers} travelers</span>
                            <span>{booking.travelDate ? formatDisplayDate(booking.travelDate) : "No date"}</span>
                            <span>${booking.totalPrice}</span>
                        </div>
                        <div className="tour-meta-grid">
                            <span>Status: {booking.status}</span>
                            <span>Payment: {booking.paymentStatus}</span>
                            <span>{booking.paymentProvider || "Not selected"}</span>
                        </div>
                    </div>

                    <form className="info-box review-form" onSubmit={handleSubmit}>
                        <h3>{isPaid ? "Payment already completed" : "Select payment method"}</h3>
                        <div className="card-actions">
                            <MotionButton
                                type="button"
                                className={`btn ${form.method === "card" ? "" : "btn-outline secondary-btn"}`}
                                onClick={() => handleMethodChange("card")}
                                disabled={isPaid}
                            >
                                Card Payment
                            </MotionButton>
                            <MotionButton
                                type="button"
                                className={`btn ${form.method === "cash" ? "" : "btn-outline secondary-btn"}`}
                                onClick={() => handleMethodChange("cash")}
                                disabled={isPaid}
                            >
                                Pay At Hotel / Cash
                            </MotionButton>
                        </div>

                        {form.method === "card" ? (
                            <>
                                <input
                                    placeholder="Cardholder Name"
                                    value={form.cardName}
                                    onChange={(e) => setForm({ ...form, cardName: e.target.value })}
                                    disabled={isPaid}
                                />
                                <input
                                    placeholder="Card Number"
                                    value={form.cardNumber}
                                    onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                                    disabled={isPaid}
                                />
                                <div className="tour-meta-grid">
                                    <input
                                        placeholder="MM/YY"
                                        value={form.expiry}
                                        onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                                        disabled={isPaid}
                                    />
                                    <input
                                        placeholder="CVV"
                                        value={form.cvv}
                                        onChange={(e) => setForm({ ...form, cvv: e.target.value })}
                                        disabled={isPaid}
                                    />
                                </div>
                            </>
                        ) : (
                            <input
                                placeholder="Contact Number For Cash Payment"
                                value={form.cashContact}
                                onChange={(e) => setForm({ ...form, cashContact: e.target.value })}
                                disabled={isPaid}
                            />
                        )}

                        <textarea
                            placeholder="Optional payment note"
                            value={form.notes}
                            onChange={(e) => setForm({ ...form, notes: e.target.value })}
                            disabled={isPaid}
                        />

                        <div className="card-actions">
                            <MotionButton className="btn" type="submit" disabled={saving || isPaid}>
                                {isPaid ? "Already Paid" : saving ? "Confirming..." : "Confirm Payment"}
                            </MotionButton>
                            <MotionButton
                                className="btn btn-outline secondary-btn"
                                type="button"
                                onClick={() => navigate("/my-bookings")}
                            >
                                Back To Bookings
                            </MotionButton>
                        </div>
                    </form>
                </div>
            </section>
        </>
    );
};

export default Payment;
