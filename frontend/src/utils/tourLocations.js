export const getTourLocations = (tour) => {
    if (Array.isArray(tour?.locations) && tour.locations.length) {
        return tour.locations.filter(Boolean);
    }

    return tour?.location ? [tour.location] : [];
};

export const getPrimaryTourLocation = (tour) => getTourLocations(tour)[0] || null;

export const getTourLocationNames = (tour) =>
    getTourLocations(tour)
        .map((location) => location?.title)
        .filter(Boolean);
