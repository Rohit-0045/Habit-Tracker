// Central TypeScript types
export type HabitStatus = 'pending' | 'completed' | 'missed';

export interface HistoryEntry {
    date: string;
    status: 'completed' | 'missed' | 'pending';
}

export type Habit = {
    id: string;
    title: string;
    time: string; // "08:00 AM"
    status: HabitStatus;
    history: HistoryEntry[]; // ISO dates 'YYYY-MM-DD' when completed
};
