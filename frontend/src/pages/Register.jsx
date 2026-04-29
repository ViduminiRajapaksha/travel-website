import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import MotionButton from "../components/MotionButton";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/useAuth";
import { useToast } from "../context/useToast";
import getApiError from "../utils/getApiError";

const Register = () => {
    const [form, setForm] = useState({ 
        fullName: "", 
        email: "", 
        password: "", 
        confirmPassword: "", 
        phoneNumber: "", 
        country: "", 
        termsAccepted: false 
    });
    const { setUserInfo } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation checks
        if (form.password !== form.confirmPassword) {
            showToast({
                title: "Validation Error",
                message: "Passwords do not match.",
                type: "error"
            });
            return;
        }

        if (!form.termsAccepted) {
            showToast({
                title: "Validation Error", 
                message: "You must accept the Terms & Conditions to register.",
                type: "error"
            });
            return;
        }

        try {
            const { data } = await api.post("/auth/register", form);
            setUserInfo(data);
            showToast({
                title: "Account created",
                message: "Welcome to TravelGo. Your profile is ready.",
                type: "success"
            });
            navigate("/");
        } catch (error) {
            showToast({
                title: "Registration failed",
                message: getApiError(error, "Unable to create your account."),
                type: "error"
            });
        }
    };

    return (
        <>
            <PageHero
                eyebrow="Create Account"
                title="Create your account and start planning your next escape"
                description="Save your details, manage reservations, and keep your journeys organized."
                pageType="auth"
            />

            <section className="section auth-page">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <h2>Create Account</h2>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                        required
                    />
                    <input
                        type="tel"
                        placeholder="Phone Number"
                        value={form.phoneNumber}
                        onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Country"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        required
                    />
                    <div className="checkbox-container" style={{ display: 'flex', alignItems: 'center', gap: '2px', justifyContent: 'flex-start', width: '50%', padding: 0, margin: 0 }}>
                        <input
                            type="checkbox"
                            id="terms"
                            checked={form.termsAccepted}
                            onChange={(e) => setForm({ ...form, termsAccepted: e.target.checked })}
                            required
                            style={{ margin: 0, marginLeft: '-20px', padding: 0 }}
                        />
                        <label htmlFor="terms" style={{ margin: 0, whiteSpace: 'nowrap' }}>I agree to the Terms & Conditions</label>
                    </div>
                    <MotionButton className="btn" type="submit">Register</MotionButton>
                    <p>Already have an account? <Link to="/login">Login</Link></p>
                </form>
            </section>
        </>
    );
};

export default Register;
