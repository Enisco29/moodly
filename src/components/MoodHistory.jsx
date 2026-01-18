import React from 'react';

const MOOD_COLORS = {
    happy: 'var(--mood-happy)',
    good: 'var(--mood-good)',
    okay: 'var(--mood-okay)',
    sad: 'var(--mood-sad)',
    stressed: 'var(--mood-stressed)'
};

export function MoodHistory({ moods }) {
    // Generate last 7 days
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        days.push(d);
    }

    return (
        <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-sm)'
        }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Last 7 Days</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {days.map((date) => {
                    const dateStr = date.toISOString().split('T')[0];
                    const mood = moods[dateStr];
                    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                    const dayNum = date.getDate();

                    return (
                        <div key={dateStr} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: mood ? MOOD_COLORS[mood] : '#F7FAFC',
                                border: mood ? 'none' : '1px dashed #CBD5E0'
                            }} />
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>{dayName}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{dayNum}</div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
