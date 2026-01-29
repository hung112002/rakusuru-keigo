import React from 'react';

export default function Card({ children, title, className = '', ...props }) {
    return (
        <div
            className={`glass-panel ${className}`}
            style={{
                padding: '1.25rem',
                marginBottom: '1rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255,255,255,0.6)',
                background: 'rgba(255, 255, 255, 0.8)'
            }}
            {...props}
        >
            {title && (
                <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    marginBottom: '1rem',
                    color: 'var(--text-main)'
                }}>
                    {title}
                </h3>
            )}
            {children}
        </div>
    );
}
