import { useEffect, useState } from "react";
import api from "../api/axios";
import MotionButton from "../components/MotionButton";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/useAuth";
import { useToast } from "../context/useToast";
import getApiError from "../utils/getApiError";

const Profile = () => {
    const { userInfo, setUserInfo } = useAuth();
    const { showToast } = useToast();
    const [form, setForm] = useState({ fullName: "", email: "", phoneNumber: "", country: "" });
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [saving, setSaving] = useState(false);
    const [updatingPassword, setUpdatingPassword] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await api.get("/users/profile");
                setForm({ fullName: data.name, email: data.email, phoneNumber: data.phoneNumber || "", country: data.country || "" });
            } catch (error) {
                showToast({
                    title: "Could not load profile",
                    message: getApiError(error, "Please refresh and try again."),
                    type: "error"
                });
            }
        };

        fetchProfile();
    }, [showToast]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const { data } = await api.put("/users/profile", form);
            if (userInfo) {
                setUserInfo({
                    ...userInfo,
                    name: data.name,
                    email: data.email
                });
            }
            showToast({
                title: "Profile updated",
                message: "Your account information was saved successfully.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Update failed",
                message: getApiError(error, "We could not save your profile."),
                type: "error"
            });
        } finally {
            setSaving(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            showToast({
                title: "Passwords do not match",
                message: "Please make sure the new password and confirmation match.",
                type: "error"
            });
            return;
        }

        setUpdatingPassword(true);
        try {
            await api.put("/users/profile/password", {
                currentPassword: passwordForm.currentPassword,
                newPassword: passwordForm.newPassword
            });
            setPasswordForm({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });
            showToast({
                title: "Password updated",
                message: "Your sign-in password was changed successfully.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Password update failed",
                message: getApiError(error, "We could not update your password."),
                type: "error"
            });
        } finally {
            setUpdatingPassword(false);
        }
    };

    return (
        <>
            <PageHero
                title="Profile"
                description="Manage your personal information, bookings, and account settings."
            />

            <section className="section">
                <div className="container profile-grid">
                    <form className="auth-form" onSubmit={handleSubmit}>
                        <h2>My Profile</h2>
                        <input
                            type="text"
                            placeholder="Full name"
                            value={form.fullName}
                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        />
                        <input
                            type="email"
                            placeholder="Email address"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            value={form.phoneNumber}
                            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                        />
                        <input
                            type="text"
                            placeholder="Country"
                            value={form.country}
                            onChange={(e) => setForm({ ...form, country: e.target.value })}
                        />
                        <MotionButton className="btn" type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Update Profile"}
                        </MotionButton>
                    </form>

                    <form className="auth-form" onSubmit={handlePasswordSubmit}>
                        <h2>Change Password</h2>
                        <input
                            type="password"
                            placeholder="Current password"
                            value={passwordForm.currentPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                        />
                        <input
                            type="password"
                            placeholder="New password"
                            value={passwordForm.newPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        />
                        <input
                            type="password"
                            placeholder="Confirm new password"
                            value={passwordForm.confirmPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        />
                        <MotionButton className="btn btn-outline secondary-btn" type="submit" disabled={updatingPassword}>
                            {updatingPassword ? "Updating..." : "Change Password"}
                        </MotionButton>
                    </form>
                </div>
            </section>
        </>
    );
};

export default Profile;
