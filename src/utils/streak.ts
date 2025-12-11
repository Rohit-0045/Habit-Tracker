import { isoDate } from "./date";

export const computeStreaksFromDates = (dates: string[] = []) => {
    if (!dates.length) return { current: 0, longest: 0 };

    const sorted = Array.from(new Set(dates)).sort(); // sort ascending

    // Longest streak
    let longest = 1, run = 1;
    for (let i = 1; i < sorted.length; i++) {
        const prev = new Date(sorted[i - 1]);
        const curr = new Date(sorted[i]);
        const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
        if (diff === 1) run++;
        else run = 1;
        if (run > longest) longest = run;
    }

    // Current streak (consecutive days ending today)
    let current = 0;
    const today = new Date();
    for (let i = 0; ; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = isoDate(d);
        if (sorted.includes(key)) current++;
        else break;
    }

    return { current, longest };
};


// export const isoDate = (d = new Date()) => d.toISOString().slice(0, 10); // YYYY-MM-DD

export const calculateStreaks = (history: { date: string; status: string }[]) => {
    if (!history.length) return { currentStreak: 0, longestStreak: 0 };

    // Sort by date ascending
    const sorted = [...history].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    let longestStreak = 0;
    let currentStreak = 0;
    let tempStreak = 0;

    // Loop to calculate streaks
    for (let i = 0; i < sorted.length; i++) {
        const { date, status } = sorted[i];

        if (status === 'completed') {
            // check previous day
            if (i > 0) {
                const prevDate = new Date(sorted[i - 1].date);
                const currDate = new Date(date);
                const diff = (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24);
                if (diff === 1) tempStreak++;
                else tempStreak = 1;
            } else tempStreak = 1;

            if (tempStreak > longestStreak) longestStreak = tempStreak;
        } else {
            tempStreak = 0; // streak breaks
        }
    }

    // Calculate current streak (consecutive days till today)
    currentStreak = 0;
    for (let i = sorted.length - 1; i >= 0; i--) {
        const { date, status } = sorted[i];
        if (status !== 'completed') break;

        const today = new Date(isoDate());
        const entryDate = new Date(date);
        const diff = (today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24);

        if (i === sorted.length - 1 && diff === 0) currentStreak++;
        else if (i < sorted.length - 1) {
            const nextDate = new Date(sorted[i + 1].date);
            const dayDiff = (nextDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24);
            if (dayDiff === 1) currentStreak++;
            else break;
        }
    }

    return { currentStreak, longestStreak };
};
