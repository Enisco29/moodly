const STORAGE_KEY = 'daily_mood_tracker_data';

export const getMoods = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch (error) {
        console.error('Error loading moods:', error);
        return {};
    }
};

export const saveMood = (date, mood) => {
    try {
        const moods = getMoods();
        moods[date] = mood;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(moods));
        return moods;
    } catch (error) {
        console.error('Error saving mood:', error);
        return {};
    }
};

export const getStreak = (moods) => {
    const dates = Object.keys(moods).sort();
    if (dates.length === 0) return 0;

    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // If no entry for today or yesterday, streak is broken (or 0 if never started)
    if (!moods[today] && !moods[yesterday]) {
        // Check if the last entry was recently? 
        // Actually strictly speaking, a streak breaks if you miss a day. 
        // But if I check today and I haven't logged yet, the streak from yesterday should still be valid until I miss today.
        // So if last date is yesterday, streak is alive.
        // If last date is older than yesterday, streak is 0.

        const lastDate = dates[dates.length - 1];
        if (lastDate === yesterday) {
            // Calculate streak ending yesterday
        } else {
            return 0;
        }
    }

    // Simple streak calculation: count backwards from today/yesterday
    let currentStreak = 0;
    let checkDate = new Date();

    // Adjust starting point: if today is logged, start today. If only yesterday, start yesterday.
    const todayStr = checkDate.toISOString().split('T')[0];
    if (!moods[todayStr]) {
        checkDate.setDate(checkDate.getDate() - 1);
    }

    while (true) {
        const dateStr = checkDate.toISOString().split('T')[0];
        if (moods[dateStr]) {
            currentStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }

    return currentStreak;
};

export const getMoodCounts = (moods, days = 30) => {
    // Return frequency of moods in the last X days
    const counts = {};
    const keys = Object.keys(moods).sort().reverse(); // Newest first
    const limitDate = new Date();
    limitDate.setDate(limitDate.getDate() - days);

    for (const date of keys) {
        if (new Date(date) < limitDate) break;
        const mood = moods[date];
        counts[mood] = (counts[mood] || 0) + 1;
    }
    return counts;
};
