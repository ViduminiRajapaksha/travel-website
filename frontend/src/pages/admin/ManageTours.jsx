import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";
import MotionButton from "../../components/MotionButton";
import { useToast } from "../../context/useToast";
import { formatDisplayDate, getDateInputValue } from "../../utils/date";
import getApiError from "../../utils/getApiError";
import { getTourLocationNames, getTourLocations } from "../../utils/tourLocations";

const initialForm = {
    locations: [],
    title: "",
    duration: "",
    price: "",
    startDate: "",
    description: "",
    includes: "",
    excludes: "",
    itinerary: "",
    rating: ""
};

const formatArrayField = (value = []) => value.join("\n");

const ManageTours = () => {
    const { showToast } = useToast();
    const [tours, setTours] = useState([]);
    const [locations, setLocations] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState("");
    const [locationSearch, setLocationSearch] = useState("");

    const addLocation = (locationId) => {
        setForm((current) => {
            if (current.locations.includes(locationId)) return current;

            return {
                ...current,
                locations: [...current.locations, locationId]
            };
        });
    };

    const removeLocation = (locationId) => {
        setForm((current) => ({
            ...current,
            locations: current.locations.filter((id) => id !== locationId)
        }));
    };

    const fetchData = async () => {
        const toursRes = await api.get("/tours");
        const locationsRes = await api.get("/locations");
        setTours(toursRes.data);
        setLocations(locationsRes.data);
    };

    useEffect(() => {
        const loadData = async () => {
            const toursRes = await api.get("/tours");
            const locationsRes = await api.get("/locations");
            setTours(toursRes.data);
            setLocations(locationsRes.data);
        };

        loadData();
    }, []);

    const selectedLocations = useMemo(
        () => locations.filter((location) => form.locations.includes(location._id)),
        [form.locations, locations]
    );

    const filteredLocations = useMemo(() => {
        const query = locationSearch.trim().toLowerCase();

        return locations.filter((location) => {
            if (form.locations.includes(location._id)) {
                return false;
            }

            if (!query) {
                return true;
            }

            return [location.title, location.city, location.country]
                .filter(Boolean)
                .some((value) => value.toLowerCase().includes(query));
        });
    }, [form.locations, locationSearch, locations]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.locations.length === 0) {
            showToast({
                title: "Select locations",
                message: "Please choose at least 1 location for the tour.",
                type: "info"
            });
            return;
        }

        try {
            if (editingId) {
                await api.put(`/tours/${editingId}`, form);
            } else {
                await api.post("/tours", form);
            }

            setForm(initialForm);
            setEditingId("");
            setLocationSearch("");
            fetchData();
            showToast({
                title: editingId ? "Tour updated" : "Tour added",
                message: editingId
                    ? "The tour details were updated successfully."
                    : "The tour details were saved successfully.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Could not save tour",
                message: getApiError(error, "Please review the form and try again."),
                type: "error"
            });
        }
    };

    const startEdit = (tour) => {
        setEditingId(tour._id);
        setForm({
            locations: getTourLocations(tour).map((location) => location._id),
            title: tour.title || "",
            duration: tour.duration || "",
            price: tour.price || "",
            startDate: getDateInputValue(tour.startDate),
            description: tour.description || "",
            includes: formatArrayField(tour.includes),
            excludes: formatArrayField(tour.excludes),
            itinerary: formatArrayField(tour.itinerary),
            rating: tour.rating || ""
        });
        setLocationSearch("");
    };

    const cancelEdit = () => {
        setEditingId("");
        setForm(initialForm);
        setLocationSearch("");
    };

    const deleteTour = async (id) => {
        const confirmed = window.confirm("Delete this tour permanently?");
        if (!confirmed) return;

        await api.delete(`/tours/${id}`);
        fetchData();
        showToast({
            title: "Tour deleted",
            message: "The tour was removed successfully.",
            type: "success"
        });
    };

    return (
        <section className="section">
            <div className="container">
                <h2>Manage Tours</h2>

                <div className="admin-shell">
                    <div className="admin-panel admin-panel-form">
                        <form className="admin-form" onSubmit={handleSubmit}>
                            <div className="location-selector-group">
                                <div className="location-selector-head">
                                    <p className="field-label">Locations for this tour</p>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search locations by title, city, or country"
                                    value={locationSearch}
                                    onChange={(e) => setLocationSearch(e.target.value)}
                                />
                                {selectedLocations.length ? (
                                    <div className="selected-location-list">
                                        {selectedLocations.map((location) => (
                                            <button
                                                key={location._id}
                                                type="button"
                                                className="selected-location-chip"
                                                onClick={() => removeLocation(location._id)}
                                            >
                                                <span>{location.title}</span>
                                                <span className="chip-remove">Remove</span>
                                            </button>
                                        ))}
                                    </div>
                                ) : null}
                                <div className="location-results-list">
                                    {filteredLocations.length ? (
                                        filteredLocations.map((location) => (
                                            <button
                                                key={location._id}
                                                type="button"
                                                className="location-result-item"
                                                onClick={() => addLocation(location._id)}
                                            >
                                                <strong>{location.title}</strong>
                                                <span>{location.city}, {location.country}</span>
                                            </button>
                                        ))
                                    ) : (
                                        <p className="location-empty-state">No matching locations found.</p>
                                    )}
                                </div>
                            </div>
                            <input placeholder="Tour Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                            <input placeholder="Duration" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
                            <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                            <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                            <input placeholder="Rating" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
                            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}></textarea>
                            <textarea placeholder="Includes (comma or new line separated)" value={form.includes} onChange={(e) => setForm({ ...form, includes: e.target.value })}></textarea>
                            <textarea placeholder="Excludes (comma or new line separated)" value={form.excludes} onChange={(e) => setForm({ ...form, excludes: e.target.value })}></textarea>
                            <textarea placeholder="Itinerary steps (comma or new line separated)" value={form.itinerary} onChange={(e) => setForm({ ...form, itinerary: e.target.value })}></textarea>
                            <div className="card-actions">
                                <MotionButton className="btn" type="submit">
                                    {editingId ? "Update Tour" : "Add Tour"}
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
                            {tours.map((tour) => (
                                <div className="card management-card" key={tour._id}>
                                    <div className="card-body management-card-body">
                                        <div className="management-summary">
                                            <h3>{tour.title}</h3>
                                            <p className="meta-line">{getTourLocationNames(tour).join(" / ")}</p>
                                            <div className="management-meta">
                                                <span>{tour.duration}</span>
                                                <span>${tour.price}</span>
                                                <span>{tour.startDate ? formatDisplayDate(tour.startDate) : "Flexible date"}</span>
                                                <span>{tour.rating || 4.9} rating</span>
                                            </div>
                                        </div>
                                        <div className="management-actions">
                                            <MotionButton className="btn btn-outline secondary-btn small" onClick={() => startEdit(tour)}>
                                                Edit
                                            </MotionButton>
                                            <MotionButton className="btn small danger" onClick={() => deleteTour(tour._id)}>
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

export default ManageTours;
