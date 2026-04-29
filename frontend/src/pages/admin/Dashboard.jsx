import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import LoadingState from "../../components/LoadingState";
import { useToast } from "../../context/useToast";
import getApiError from "../../utils/getApiError";

const Dashboard = () => {
    const { showToast } = useToast();
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const loadStats = async () => {
            try {
                const [locationsRes, toursRes, bookingsRes, usersRes] = await Promise.all([
                    api.get("/locations"),
                    api.get("/tours"),
                    api.get("/bookings"),
                    api.get("/users")
                ]);

                setStats({
                    locations: locationsRes.data.length,
                    tours: toursRes.data.length,
                    bookings: bookingsRes.data.length,
                    users: usersRes.data.length,
                    pending: bookingsRes.data.filter((booking) => booking.status === "pending").length
                });
            } catch (error) {
                showToast({
                    title: "Could not load dashboard",
                    message: getApiError(error, "Please refresh and try again."),
                    type: "error"
                });
            }
        };

        loadStats();
    }, [showToast]);

    const cards = [
        { title: "Manage Locations", description: "Create, review, and maintain destination records.", to: "/admin/locations" },
        { title: "Manage Tours", description: "Create tour packages and assign them to destinations.", to: "/admin/tours" },
        { title: "Manage Bookings", description: "Review user bookings and confirm or cancel requests.", to: "/admin/bookings" },
        { title: "Manage Users", description: "Monitor registered users and control platform access.", to: "/admin/users" }
    ];

    return (
        <section className="section">
            <div className="container">
                <div className="section-heading">
                    <span className="section-kicker">Administration</span>
                    <h2>Admin Dashboard</h2>
                </div>

                {!stats ? <LoadingState title="Loading admin analytics" description="Collecting platform totals and booking activity." /> : (
                    <div className="stats-grid">
                        <div className="stat-card"><span>Locations</span><strong>{stats.locations}</strong></div>
                        <div className="stat-card"><span>Tours</span><strong>{stats.tours}</strong></div>
                        <div className="stat-card"><span>Bookings</span><strong>{stats.bookings}</strong></div>
                        <div className="stat-card"><span>Users</span><strong>{stats.users}</strong></div>
                        <div className="stat-card"><span>Pending</span><strong>{stats.pending}</strong></div>
                    </div>
                )}
                <div className="grid-2">
                    {cards.map((card) => (
                        <Link key={card.title} to={card.to} className="info-box dashboard-card">
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Dashboard;
