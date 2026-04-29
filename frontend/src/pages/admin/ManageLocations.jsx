import { useEffect, useState } from "react";
import api from "../../api/axios";
import MotionButton from "../../components/MotionButton";
import { useToast } from "../../context/useToast";
import getApiError from "../../utils/getApiError";

const initialForm = {
    title: "",
    country: "",
    city: "",
    description: "",
    image: "",
    priceFrom: "",
    category: "city",
    featured: false,
    rating: ""
};

const ManageLocations = () => {
    const { showToast } = useToast();
    const [locations, setLocations] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState("");

    const fetchLocations = async () => {
        const { data } = await api.get("/locations");
        setLocations(data);
    };

    useEffect(() => {
        const loadLocations = async () => {
            const { data } = await api.get("/locations");
            setLocations(data);
        };

        loadLocations();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/locations/${editingId}`, form);
            } else {
                await api.post("/locations", form);
            }

            setForm(initialForm);
            setEditingId("");
            fetchLocations();
            showToast({
                title: editingId ? "Location updated" : "Location added",
                message: editingId
                    ? "The destination was updated successfully."
                    : "The destination was saved with its detailed content.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Could not save location",
                message: getApiError(error, "Please check the form and try again."),
                type: "error"
            });
        }
    };

    const startEdit = (location) => {
        setEditingId(location._id);
        setForm({
            title: location.title || "",
            country: location.country || "",
            city: location.city || "",
            description: location.description || "",
            image: location.image || "",
            priceFrom: location.priceFrom || "",
            category: location.category || "city",
            featured: Boolean(location.featured),
            rating: location.rating || ""
        });
    };

    const cancelEdit = () => {
        setEditingId("");
        setForm(initialForm);
    };

    const deleteLocation = async (id) => {
        const confirmed = window.confirm("Delete this location permanently?");
        if (!confirmed) return;

        await api.delete(`/locations/${id}`);
        fetchLocations();
        showToast({
            title: "Location deleted",
            message: "The destination was removed.",
            type: "success"
        });
    };

    return (
        <section className="section">
            <div className="container">
                <h2>Manage Locations</h2>

                <div className="admin-shell">
                    <div className="admin-panel admin-panel-form">
                        <form className="admin-form" onSubmit={handleSubmit}>
                            <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                            <input placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
                            <input placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                            <input placeholder="Main image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                            <input placeholder="Starting Price" value={form.priceFrom} onChange={(e) => setForm({ ...form, priceFrom: e.target.value })} />
                            <input placeholder="Rating" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
                            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                                <option value="city">City</option>
                                <option value="beach">Beach</option>
                                <option value="mountain">Mountain</option>
                                <option value="adventure">Adventure</option>
                                <option value="culture">Culture</option>
                            </select>
                            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                            <label className="checkbox-row">
                                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                                <span>Featured destination</span>
                            </label>
                            <div className="card-actions">
                                <MotionButton className="btn" type="submit">
                                    {editingId ? "Update Location" : "Add Location"}
                                </MotionButton>
                                {editingId ? (
                                    <MotionButton className="btn btn-outline secondary-btn" type="button" onClick={cancelEdit}>
                                        Cancel Edit
                                    </MotionButton>
                                ) : null}
                            </div>
                        </form>
                    </div>

                    <div className="admin-panel admin-panel-list">
                        <div className="admin-list-grid">
                            {locations.map((loc) => (
                                <div className="card management-card" key={loc._id}>
                                    <div className="card-body management-card-body">
                                        <div className="management-summary">
                                            <h3>{loc.title}</h3>
                                            <p className="meta-line">{loc.city}, {loc.country}</p>
                                            <div className="management-meta">
                                                <span className="pill">{loc.category}</span>
                                                <span>From ${loc.priceFrom}</span>
                                                {loc.featured ? <span>Featured</span> : null}
                                            </div>
                                        </div>
                                        <div className="management-actions">
                                            <MotionButton className="btn btn-outline secondary-btn small" onClick={() => startEdit(loc)}>
                                                Edit
                                            </MotionButton>
                                            <MotionButton className="btn small danger" onClick={() => deleteLocation(loc._id)}>
                                                Delete
                                            </MotionButton>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ManageLocations;
