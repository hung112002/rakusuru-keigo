import React from 'react';

export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
    const baseStyle = {
        padding: '0.75rem 1rem',
        borderRadius: 'var(--radius-md)',
        fontWeight: '600',
        fontSize: '1rem',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
    };

    const variants = {
        primary: {
            background: 'var(--primary)',
            color: 'white',
            boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)',
        },
        secondary: {
            background: 'var(--surface)',
            color: 'var(--text-main)',
            border: '1px solid var(--border)',
        },
        ghost: {
            background: 'transparent',
            color: 'var(--text-muted)',
        },
        success: {
            background: 'var(--success)',
            color: 'white',
            boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.3)',
        }
    };

    return (
        <button
            onClick={onClick}
            className={`${className}`}
            style={{ ...baseStyle, ...variants[variant] }}
            {...props}
        >
            {children}
        </button>
    );
}
