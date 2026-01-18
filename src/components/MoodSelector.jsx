import React from 'react';
import { Laugh, Smile, Meh, Frown, AlertCircle } from 'lucide-react';

const MOODS = [
    { id: 'happy', label: 'Happy', icon: Laugh, color: 'var(--mood-happy)' },
    { id: 'good', label: 'Good', icon: Smile, color: 'var(--mood-good)' },
    { id: 'okay', label: 'Okay', icon: Meh, color: 'var(--mood-okay)' },
    { id: 'sad', label: 'Sad', icon: Frown, color: 'var(--mood-sad)' },
    { id: 'stressed', label: 'Stressed', icon: AlertCircle, color: 'var(--mood-stressed)' },
];

export function MoodSelector({ onSelect, selectedMood, disabled }) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem', margin: '2rem 0' }}>
            {MOODS.map((mood) => {
                const Icon = mood.icon;
                const isSelected = selectedMood === mood.id;
                const isDimmed = disabled && !isSelected;

                return (
                    <button
                        key={mood.id}
                        onClick={() => !disabled && onSelect(mood.id)}
                        disabled={disabled}
                        aria-label={mood.label}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '1rem 0.5rem',
                            background: isSelected ? mood.color : 'white',
                            borderRadius: 'var(--radius)',
                            transition: 'all 0.2s ease',
                            transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                            opacity: isDimmed ? 0.5 : 1,
                            boxShadow: isSelected ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                            color: isSelected ? 'white' : 'var(--text-muted)',
                            cursor: disabled ? 'default' : 'pointer'
                        }}
                    >
                        <Icon size={32} />
                        <span style={{ fontSize: '0.75rem', marginTop: '0.5rem', fontWeight: 500 }}>
                            {mood.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
