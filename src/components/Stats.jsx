import React from 'react';
import { Flame, Activity } from 'lucide-react';

export function Stats({ streak, topMood }) {
    // Map mood ID to display label
    const getMoodLabel = (id) => {
        const labels = {
            happy: 'Happy',
            good: 'Good',
            okay: 'Okay',
            sad: 'Sad',
            stressed: 'Stressed'
        };
        return labels[id] || '-';
    };

    return (
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{
                flex: 1,
                background: 'white',
                padding: '1rem',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
            }}>
                <div style={{ padding: '0.5rem', background: '#FEF3C7', borderRadius: '50%', color: '#D97706' }}>
                    <Flame size={20} />
                </div>
                <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Streak</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{streak} Days</div>
                </div>
            </div>

            <div style={{
                flex: 1,
                background: 'white',
                padding: '1rem',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
            }}>
                <div style={{ padding: '0.5rem', background: '#E0E7FF', borderRadius: '50%', color: '#4F46E5' }}>
                    <Activity size={20} />
                </div>
                <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Average</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{topMood ? getMoodLabel(topMood) : '-'}</div>
                </div>
            </div>
        </div>
    );
}
