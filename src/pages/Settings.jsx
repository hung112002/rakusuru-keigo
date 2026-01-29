import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAppContext } from '../contexts/AppContext';

export default function Settings() {
    const { clearData } = useAppContext();

    const handleClear = () => {
        if (confirm('Are you sure you want to delete all history and favorites? This cannot be undone.')) {
            clearData();
            alert('Data cleared.');
        }
    };

    return (
        <div className="animate-fade-in">
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Settings</h2>

            <Card title="Language (App UI)">
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Currently, the interface focuses on English/Japanese. Content generation supports VN/EN/JP.</p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Button variant="primary" style={{ width: 'auto', fontSize: '0.9rem' }}>English</Button>
                    <Button variant="secondary" style={{ width: 'auto', fontSize: '0.9rem', opacity: 0.6 }}>日本語 (Coming Soon)</Button>
                </div>
            </Card>

            <Card title="Disclaimer (免責事項)">
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    This app generates templates for reference only.
                    Please verify the content yourself before sending.
                    The developer is not responsible for any misunderstandings or issues arising from the use of this app.
                    <br /><br />
                    本アプリはあくまでテンプレートを生成するものであり、内容の正確性を法的に保証するものではありません。送信前に必ずご自身で確認してください。
                </p>
                <div style={{ marginTop: '1rem', padding: '0.5rem', background: '#fee2e2', borderRadius: '4px', color: '#991b1b', fontSize: '0.85rem' }}>
                    <strong>Note:</strong> Do not input sensitive personal information (credit cards, passwords, etc.).<br />
                    個人情報（クレジットカード、パスワード等）は入力しないでください。
                </div>
            </Card>

            <Card title="Data Management">
                <p style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>Clear all local history and favorites.</p>
                <Button variant="secondary" onClick={handleClear} style={{ color: 'var(--error)', borderColor: 'var(--error)' }}>
                    Reset All Data
                </Button>
            </Card>

            <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                Rakusuru Keigo v1.0.0
            </div>
            <div style={{ height: '60px' }}></div>
        </div>
    );
}
