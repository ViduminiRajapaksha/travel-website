import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import MotionButton from "../components/MotionButton";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/useAuth";
import { useToast } from "../context/useToast";
import getApiError from "../utils/getApiError";

const Login = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const { setUserInfo } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const { data } = await api.post("/auth/login", form);
            setUserInfo(data);
            showToast({
                title: "Welcome back",
                message: "You have successfully signed in.",
                type: "success"
            });
            navigate("/");
        } catch (error) {
            showToast({
                title: "Login failed",
                message: getApiError(error, "Unable to sign in right now."),
                type: "error"
            });
        }
    };

    return (
        <>
            <PageHero
                eyebrow="Sign In"
                title="Sign in to your account"
                description="Access your bookings, saved places, and travel details."
                pageType="auth"
            />

            <section className="section auth-page">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <h2>Login</h2>
                    <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                    <MotionButton className="btn" type="submit">Login</MotionButton>
                    <p>Do not have an account? <Link to="/register">Register</Link></p>
                </form>
            </section>
        </>
    );
};

export default Login;
