import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import LocationCard from "../components/LocationCard";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import { useToast } from "../context/useToast";
import getApiError from "../utils/getApiError";

const Locations = () => {
    const { showToast } = useToast();
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: "",
        category: "",
        minPrice: "",
        maxPrice: ""
    });

    useEffect(() => {
        const loadLocations = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams();
                Object.entries(filters).forEach(([key, value]) => {
                    if (value) params.set(key, value);
                });

                const { data } = await api.get(`/locations?${params.toString()}`);
                setLocations(data);
            } catch (error) {
                showToast({
                    title: "Could not load destinations",
                    message: getApiError(error, "Please try again in a moment."),
                    type: "error"
                });
            } finally {
                setLoading(false);
            }
        };

        loadLocations();
    }, [filters, showToast]);

    const resultCopy = useMemo(() => `${locations.length} destinations found`, [locations.length]);

    return (
        <>
            <PageHero
                title="Destinations"
                description="Explore beautiful destinations across Sri Lanka with advanced search and filtering options."
            />

            <section className="section">
                <div className="container">
                    <SectionHeader
                        eyebrow="Advanced Search"
                        title="Find destinations that match your travel style"
                        description={resultCopy}
                    />

                    <div className="filter-panel">
                        <input
                            type="text"
                            placeholder="Search by city, country, or destination"
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        />
                        <select
                            value={filters.category}
                            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                        >
                            <option value="">All Categories</option>
                            <option value="beach">Beach</option>
                            <option value="mountain">Mountain</option>
                            <option value="city">City</option>
                            <option value="adventure">Adventure</option>
                            <option value="culture">Culture</option>
                        </select>
                        <input
                            type="number"
                            placeholder="Min price"
                            value={filters.minPrice}
                            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                        />
                        <input
                            type="number"
                            placeholder="Max price"
                            value={filters.maxPrice}
                            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                        />
                    </div>

                    {loading ? (
                        <LoadingState title="Loading destinations" description="Gathering the latest location collection for you." />
                    ) : locations.length === 0 ? (
                        <EmptyState title="No destinations found" description="Try adjusting your search or price range to see more options." />
                    ) : (
                        <div className="grid-3">
                            {locations.map((location) => (
                                <LocationCard key={location._id} location={location} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default Locations;
