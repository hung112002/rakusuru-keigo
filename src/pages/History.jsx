import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAppContext } from '../contexts/AppContext';

export default function History() {
    const { history, toggleFavorite, favorites } = useAppContext();

    const isFav = (item) => favorites.some(f => f.content.ja === item.content.ja);

    return (
        <div className="animate-fade-in">
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>History ({history.length})</h2>
            {history.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No history yet.</p>}

            {history.map((item) => (
                <Card key={item.id} className="animate-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {new Date(item.timestamp).toLocaleString()}
                        </span>
                        <button onClick={() => toggleFavorite(item)} style={{ fontSize: '1.2rem', background: 'none' }}>
                            {isFav(item) ? '⭐' : '☆'}
                        </button>
                    </div>
                    <p style={{ fontSize: '0.95rem', marginBottom: '0.5rem', whiteSpace: 'pre-wrap' }}>
                        {item.content.ja}
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Button variant="secondary" onClick={() => navigator.clipboard.writeText(item.content.ja).then(() => alert('Copied JA!'))} style={{ fontSize: '0.8rem', padding: '0.5rem' }}>
                            Copy JP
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
