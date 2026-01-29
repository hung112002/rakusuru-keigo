import React from 'react';
import { SCENARIOS } from '../data/scenarios';
import Card from '../components/ui/Card';

export default function Templates({ onSelect }) {
    const categories = [...new Set(SCENARIOS.map(s => s.category))];

    return (
        <div className="animate-fade-in">
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Templates</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Choose a scenario to start generating your message.
            </p>

            {categories.map(cat => (
                <div key={cat} style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ textTransform: 'capitalize', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.2rem' }}>
                        {cat}
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem' }}>
                        {SCENARIOS.filter(s => s.category === cat).map(s => (
                            <div
                                key={s.id}
                                onClick={() => onSelect(s)}
                                className="glass-panel"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '1rem',
                                    gap: '1rem',
                                    cursor: 'pointer',
                                    transition: 'background 0.2s',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'rgba(255, 255, 255, 0.6)'
                                }}
                            >
                                <span style={{ fontSize: '1.8rem' }}>{s.icon}</span>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>{s.label.ja}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.label.en} / {s.label.vi}</div>
                                </div>
                                <div style={{ color: 'var(--primary)', fontSize: '1.2rem' }}>→</div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            <div style={{ height: '60px' }}></div>
        </div>
    );
}
