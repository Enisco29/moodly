import { useState, useEffect } from 'react';
import { getMoods, saveMood, getStreak, getMoodCounts } from '../lib/storage';

export function useMoods() {
    const [moods, setMoods] = useState({});
    const [streak, setStreak] = useState(0);
    const [mostFrequent, setMostFrequent] = useState(null);
    const [todayMood, setTodayMood] = useState(null);

    useEffect(() => {
        const data = getMoods();
        setMoods(data);
        updateStats(data);
    }, []);

    const updateStats = (data) => {
        setStreak(getStreak(data));

        // Most frequent in last 30 days
        const counts = getMoodCounts(data, 30);
        let topMood = null;
        let maxCount = 0;

        for (const [mood, count] of Object.entries(counts)) {
            if (count > maxCount) {
                maxCount = count;
                topMood = mood;
            }
        }
        setMostFrequent(topMood);

        // Check today
        const today = new Date().toISOString().split('T')[0];
        if (data[today]) {
            setTodayMood(data[today]);
        }
    };

    const logMood = (mood) => {
        const today = new Date().toISOString().split('T')[0];
        if (todayMood) return; // Prevent overwriting if already logged (Daily Lock)

        const newData = saveMood(today, mood);
        setMoods(newData);
        setTodayMood(mood);
        updateStats(newData);
    };

    return {
        moods,
        streak,
        mostFrequent,
        todayMood,
        logMood
    };
}
