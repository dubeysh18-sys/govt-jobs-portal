import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [favorites, setFavorites] = useState(() => {
        try {
            const saved = localStorage.getItem('gjp-favorites');
            return saved ? JSON.parse(saved) : ['upsc-cse-2024', 'ssc-si-2024', 'rrb-ntpc-2023', 'job-5'];
        } catch { return []; }
    });
    const [activeFilters, setActiveFilters] = useState({
        qualification: '',
        subject: '',
        region: '',
        category: 'All',
        status: '',
    });

    useEffect(() => {
        localStorage.setItem('gjp-favorites', JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (id) => {
        setFavorites(prev =>
            prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
        );
    };

    const isFavorite = (id) => favorites.includes(id);

    return (
        <AppContext.Provider value={{
            isLoggedIn, setIsLoggedIn,
            favorites, toggleFavorite, isFavorite,
            activeFilters, setActiveFilters,
        }}>
            {children}
        </AppContext.Provider>
    );
}

export const useApp = () => useContext(AppContext);
