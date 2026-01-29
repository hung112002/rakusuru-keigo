import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const AppContext = createContext();

export function AppProvider({ children }) {
    const [history, setHistory] = useLocalStorage('rakusuru_history', []);
    const [favorites, setFavorites] = useLocalStorage('rakusuru_favorites', []);
    const [settings, setSettings] = useLocalStorage('rakusuru_settings', {
        language: 'ja', // UI Language
        theme: 'light'
    });

    const addToHistory = (item) => {
        // Add to top, limit to 20
        setHistory((prev) => {
            const newItem = { ...item, id: Date.now(), timestamp: new Date().toISOString() };
            const newHistory = [newItem, ...prev].slice(0, 20);
            return newHistory;
        });
    };

    const toggleFavorite = (item) => {
        setFavorites((prev) => {
            const exists = prev.find(i => i.content.ja === item.content.ja); // Simple check by JA content
            if (exists) {
                return prev.filter(i => i.content.ja !== item.content.ja);
            } else {
                return [item, ...prev];
            }
        });
    };

    const clearData = () => {
        setHistory([]);
        setFavorites([]);
    };

    return (
        <AppContext.Provider value={{
            history,
            favorites,
            settings,
            setSettings,
            addToHistory,
            toggleFavorite,
            clearData
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    return useContext(AppContext);
}
