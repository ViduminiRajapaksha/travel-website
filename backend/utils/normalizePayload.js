const splitLines = (value) => {
    if (Array.isArray(value)) {
        return value.filter(Boolean);
    }

    if (typeof value !== "string") {
        return [];
    }

    return value
        .split(/\r?\n|,/)
        .map((item) => item.trim())
        .filter(Boolean);
};

const normalizeIds = (value) => {
    if (Array.isArray(value)) {
        return value.map((item) => String(item).trim()).filter(Boolean);
    }

    if (typeof value !== "string") {
        return [];
    }

    return value
        .split(/\r?\n|,/)
        .map((item) => item.trim())
        .filter(Boolean);
};

const normalizeLocationPayload = (body) => ({
    ...body,
    priceFrom: Number(body.priceFrom),
    rating: body.rating ? Number(body.rating) : 4.8,
    featured: body.featured === true || body.featured === "true"
});

const normalizeTourPayload = (body) => ({
    ...body,
    location: undefined,
    locations: normalizeIds(body.locations || body.location),
    price: Number(body.price),
    startDate: body.startDate ? new Date(`${body.startDate}T00:00:00.000Z`) : null,
    rating: body.rating ? Number(body.rating) : 4.9,
    includes: splitLines(body.includes),
    excludes: splitLines(body.excludes),
    itinerary: splitLines(body.itinerary)
});

module.exports = {
    normalizeLocationPayload,
    normalizeTourPayload
};
