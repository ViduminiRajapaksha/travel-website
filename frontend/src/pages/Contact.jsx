import { useState } from "react";
import PageHero from "../components/PageHero";
import MotionButton from "../components/MotionButton";
import { useToast } from "../context/useToast";

const Contact = () => {
    const { showToast } = useToast();
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [sending, setSending] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);

        try {
            // Simulate sending contact form
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            showToast({
                title: "Message sent",
                message: "We'll get back to you within 24 hours.",
                type: "success"
            });

            setForm({ name: "", email: "", subject: "", message: "" });
        } catch (error) {
            showToast({
                title: "Failed to send",
                message: "Please try again or call us directly.",
                type: "error"
            });
        } finally {
            setSending(false);
        }
    };

    return (
        <>
            <PageHero
                title="Contact us"
                description="Get in touch with our team for travel planning, bookings, and support."
            />

            <section className="section">
                <div className="container contact-grid">
                    <div className="info-box">
                        <h3>Get in touch</h3>
                        <p>Email: hello@travelgo.lk</p>
                        <p>Phone: +94 77 123 4567</p>
                        <p>Address: Colombo, Sri Lanka</p>
                    </div>
                    <div className="info-box">
                        <h3>Travel support hours</h3>
                        <p>Monday to Saturday</p>
                        <p>8:30 AM to 6:00 PM</p>
                        <p>Fast response for booking and itinerary questions.</p>
                    </div>
                    <div className="info-box">
                        <h3>Send us a message</h3>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder="Your name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                required
                            />
                            <input
                                type="email"
                                placeholder="Your email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Subject"
                                value={form.subject}
                                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                required
                            />
                            <textarea
                                placeholder="Your message"
                                value={form.message}
                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                                required
                                rows="5"
                            />
                            <MotionButton className="btn" type="submit" disabled={sending}>
                                {sending ? "Sending..." : "Send Message"}
                            </MotionButton>
                        </form>
                    </div>
                    <div className="info-box">
                        <h3>Popular inquiry topics</h3>
                        <ul className="detail-list">
                            <li>Custom Sri Lanka holiday planning</li>
                            <li>Beach escapes and honeymoon tours</li>
                            <li>Heritage circuits including Sigiriya and Kandy</li>
                            <li>Hill country rail and Ella travel suggestions</li>
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
