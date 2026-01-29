import React from 'react';

export default function Navigation({ activeTab, onTabChange }) {
    const tabs = [
        { id: 'home', icon: '📝', label: 'Create' },
        { id: 'templates', icon: '📋', label: 'Templates' },
        { id: 'history', icon: 'clock', label: 'History' },
        { id: 'favorites', icon: '⭐', label: 'Favorites' },
        { id: 'settings', icon: '⚙️', label: 'Settings' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-around',
            padding: '0.5rem 0',
            zIndex: 100,
            paddingBottom: 'env(safe-area-inset-bottom)',
        }}>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        background: 'none',
                        border: 'none',
                        padding: '0.5rem',
                        flex: 1,
                        color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
                        transition: 'color 0.2s'
                    }}
                >
                    <span style={{ fontSize: '1.25rem', marginBottom: '0.2rem' }}>
                        {/* Map icon string to actual icon or emoji */}
                        {tab.icon === 'clock' ? '🕒' : tab.icon}
                    </span>
                    <span style={{ fontSize: '0.7rem', fontWeight: '500' }}>{tab.label}</span>
                </button>
            ))}
        </nav>
    );
}
