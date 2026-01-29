import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { SCENARIOS, RECIPIENTS, POLITENESS_LEVELS } from '../data/scenarios';
import { generateMessage } from '../utils/generator';
import { useAppContext } from '../contexts/AppContext';

export default function Home({ initialScenario }) {
    const { addToHistory, toggleFavorite } = useAppContext();
    const [step, setStep] = useState(initialScenario ? 'form' : 'select_scenario');
    const [selectedScenario, setSelectedScenario] = useState(initialScenario || null);

    // Form State
    const [recipient, setRecipient] = useState('manager');
    const [politeness, setPoliteness] = useState('very_polite');
    const [formData, setFormData] = useState({
        name: '',
        dept: '',
        company_name: '',
        time: '',
        reason: '',
        reason_detail: '',
        date: '',
        symptoms: '',
        topic: '',
        status: '',
        next_step: '',
        request_detail: '',
        question_detail: '',
        // Pro Reply Fields
        date_confirm: '',
        date_alt: '',
        message_body: ''
    });

    const [result, setResult] = useState(null);
    const [activeLangTab, setActiveLangTab] = useState('ja');

    useEffect(() => {
        if (initialScenario) {
            setSelectedScenario(initialScenario);
            setStep('form');
        }
    }, [initialScenario]);

    useEffect(() => {
        if (selectedScenario) {
            setFormData(prev => ({ ...prev, ...selectedScenario.defaults }));
            if (selectedScenario.category === 'business_external' || selectedScenario.category === 'pro_reply') {
                setRecipient('client');
                setPoliteness('very_polite');
            }
        }
    }, [selectedScenario]);

    const handleScenarioSelect = (scenario) => {
        setSelectedScenario(scenario);
        setStep('form');
        setResult(null);
    };

    const handleBack = () => {
        setResult(null);
        setStep('select_scenario');
    };

    const handleGenerate = () => {
        const generated = generateMessage(selectedScenario, formData, recipient, politeness);
        setResult(generated);
        addToHistory({
            scenarioId: selectedScenario.id,
            timestamp: Date.now(),
            content: generated
        });
    };

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
    };

    // Render Scenario Selection
    if (step === 'select_scenario') {
        const categories = ['pro_reply', 'business_external', 'late', 'absence', 'work', 'social', 'other'];
        const displayedCategories = [...new Set(SCENARIOS.map(s => s.category))].sort((a, b) => {
            // Custom sort to put pro_reply first
            return categories.indexOf(a) - categories.indexOf(b);
        });

        return (
            <div className="animate-fade-in">
                <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Select Scenario</h2>
                {displayedCategories.map(cat => (
                    <div key={cat} style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ textTransform: 'capitalize', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {cat === 'pro_reply' ? '⭐ Email Reply (Pro)' : cat.replace('_', ' ')}
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            {SCENARIOS.filter(s => s.category === cat).map(s => (
                                <button
                                    key={s.id}
                                    onClick={() => handleScenarioSelect(s)}
                                    style={{
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                        background: cat === 'pro_reply' ? 'linear-gradient(to bottom right, #eff6ff, white)' : 'var(--surface)',
                                        border: cat === 'pro_reply' ? '1px solid var(--primary-light)' : '1px solid var(--border)',
                                        borderRadius: 'var(--radius-md)',
                                        padding: '1rem', cursor: 'pointer', transition: 'all 0.2s', gap: '0.5rem',
                                        textAlign: 'center',
                                        boxShadow: cat === 'pro_reply' ? '0 2px 4px rgba(37, 99, 235, 0.1)' : 'none'
                                    }}
                                    className="glass-panel"
                                >
                                    <span style={{ fontSize: '2rem' }}>{s.icon}</span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{s.label.ja}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    const isExternal = selectedScenario.category === 'business_external' || selectedScenario.category === 'pro_reply';

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', gap: '0.5rem' }}>
                <Button variant="ghost" onClick={handleBack} style={{ width: 'auto', padding: '0.5rem' }}>← Back</Button>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedScenario.label.ja}</h2>
            </div>

            <Card title={isExternal ? "Email Info" : "Details"}>
                <Input label={isExternal ? "My Company/Dept" : "My Name"} value={isExternal ? formData.dept : formData.name} onChange={e => setFormData({ ...formData, [isExternal ? 'dept' : 'name']: e.target.value })} placeholder={isExternal ? "My Dept" : "Nguyen"} />
                {isExternal && <Input label="My Name (Name)" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Nguyen Van A" />}

                {(selectedScenario.fields.includes('company_name') || isExternal) &&
                    <Input label="Target Company (Organization Name)" value={formData.company_name} onChange={e => setFormData({ ...formData, company_name: e.target.value })} placeholder="Google Japan" />
                }

                <Input label="Subject/Topic (Re:)" value={formData.topic} onChange={e => setFormData({ ...formData, topic: e.target.value })} placeholder="Meeting schedule..." />
            </Card>

            <Card title="Content">
                {/* Pro Reply Specifics */}
                {selectedScenario.id === 'reply_schedule' && (
                    <>
                        <Input label="Confirm Date (Accept)" value={formData.date_confirm} onChange={e => setFormData({ ...formData, date_confirm: e.target.value })} placeholder="Jan 24th, 14:00" />
                        <div style={{ textAlign: 'center', margin: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>- OR -</div>
                        <Input label="Propose Alternative (Declining original)" value={formData.date_alt} onChange={e => setFormData({ ...formData, date_alt: e.target.value })} placeholder="Jan 25th, 10:00" />
                    </>
                )}

                {selectedScenario.id === 'reply_decline' && (
                    <Input label="Reason for Decline (Cushion logic added auto)" value={formData.reason} onChange={e => setFormData({ ...formData, reason: e.target.value })} placeholder="Schedule conflict..." />
                )}

                {selectedScenario.fields.includes('message_body') && (
                    <Input label="Message Body" value={formData.message_body} onChange={e => setFormData({ ...formData, message_body: e.target.value })} placeholder="Details..." />
                )}

                {/* Original Dynamic Fields Fallback for non-reply scenarios */}
                {selectedScenario.fields.includes('question_detail') &&
                    <Input label="Question" value={formData.question_detail} onChange={e => setFormData({ ...formData, question_detail: e.target.value })} />
                }
                {selectedScenario.fields.includes('status') &&
                    <Input label="Status" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })} />
                }
                {/* ... other fields logic ... */}
            </Card>

            <Button onClick={handleGenerate} style={{ marginBottom: '2rem' }}>Generate Reply ✨</Button>

            {result && (
                <div id="result-section" className="animate-fade-in">
                    <h3 style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>Generated Result</h3>
                    {result.subject && (
                        <div style={{ marginBottom: '0.5rem', padding: '0.75rem', background: '#f1f5f9', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: '0.9rem' }}>
                            <span style={{ fontWeight: 'bold', color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Subject</span>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>{result.subject}</span>
                                <button onClick={() => handleCopy(result.subject)} style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer' }}>Copy</button>
                            </div>
                        </div>
                    )}

                    <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
                            {['ja', 'romaji', 'en', 'vi'].map(lang => (
                                <button
                                    key={lang}
                                    onClick={() => setActiveLangTab(lang)}
                                    style={{
                                        flex: 1,
                                        padding: '0.75rem 0',
                                        background: activeLangTab === lang ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
                                        color: activeLangTab === lang ? 'var(--primary)' : 'var(--text-muted)',
                                        fontWeight: activeLangTab === lang ? 'bold' : 'fontSize'
                                    }}
                                >
                                    {lang.toUpperCase()}
                                </button>
                            ))}
                        </div>
                        <div style={{ padding: '1rem', minHeight: '120px', whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>
                            {result[activeLangTab]}
                        </div>
                        <div style={{ padding: '0.75rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}>
                            <Button variant="primary" onClick={() => handleCopy(result[activeLangTab])}>Copy Body</Button>
                            <Button variant="ghost" onClick={() => toggleFavorite({ content: result })} style={{ width: 'auto' }}>⭐</Button>
                        </div>
                    </div>
                </div>
            )}
            <div style={{ height: '100px' }}></div>
        </div>
    );
}
