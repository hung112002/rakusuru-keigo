import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAppContext } from '../contexts/AppContext';

export default function Favorites() {
    const { favorites, toggleFavorite } = useAppContext();

    return (
        <div className="animate-fade-in">
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Favorites ({favorites.length})</h2>
            {favorites.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No favorites yet. Star your generated messages (⭐) to save them here.</p>}

            {favorites.map((item) => (
                <Card key={item.id || item.timestamp} className="animate-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 'bold' }}>Saved</span>
                        <button onClick={() => toggleFavorite(item)} style={{ fontSize: '1.2rem', background: 'none' }}>
                            ⭐
                        </button>
                    </div>
                    {/* Scenario name if available */}
                    {item.scenarioId && (
                        <div style={{ fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.2rem', color: 'var(--primary)' }}>
                            {item.scenarioId.replace('_', ' ').toUpperCase()}
                        </div>
                    )}
                    <p style={{ fontSize: '0.95rem', marginBottom: '0.5rem', whiteSpace: 'pre-wrap' }}>
                        {item.content.ja}
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Button variant="secondary" onClick={() => navigator.clipboard.writeText(item.content.ja).then(() => alert('Copied JA!'))} style={{ fontSize: '0.8rem', padding: '0.5rem' }}>
                            Copy JP
                        </Button>
                        <Button variant="secondary" onClick={() => navigator.clipboard.writeText(item.content.en).then(() => alert('Copied EN!'))} style={{ fontSize: '0.8rem', padding: '0.5rem' }}>
                            Copy EN
                        </Button>
                        <Button variant="secondary" onClick={() => navigator.clipboard.writeText(item.content.vi).then(() => alert('Copied VI!'))} style={{ fontSize: '0.8rem', padding: '0.5rem' }}>
                            Copy VI
                        </Button>
                    </div>
                </Card>
            ))}
            <div style={{ height: '60px' }}></div>
        </div>
    );
}
