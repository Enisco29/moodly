import React from 'react';
import { useMoods } from './hooks/useMoods';
import { MoodSelector } from './components/MoodSelector';
import { MoodHistory } from './components/MoodHistory';
import { Stats } from './components/Stats';

function App() {
  const { moods, streak, mostFrequent, todayMood, logMood } = useMoods();

  const todayDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fade-in">
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Daily Mood</h1>
        <p style={{ color: 'var(--text-muted)' }}>{todayDate}</p>
      </header>

      <main>
        <Stats streak={streak} topMood={mostFrequent} />

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', textAlign: 'center', marginBottom: '1rem' }}>
            {todayMood ? "Today's mood is logged." : "How are you feeling today?"}
          </h2>

          <MoodSelector
            onSelect={logMood}
            selectedMood={todayMood}
            disabled={!!todayMood}
          />
        </section>

        <MoodHistory moods={moods} />
      </main>

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        <p>Your privacy matters. All data is stored locally on this device.</p>
      </footer>
    </div>
  );
}

export default App;
