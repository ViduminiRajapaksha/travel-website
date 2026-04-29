const STORAGE_KEY = "travelgo-favorites";

export const getFavorites = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
};

export const isFavorite = (id) => getFavorites().includes(id);

export const toggleFavorite = (id) => {
    const current = getFavorites();
    const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
};
