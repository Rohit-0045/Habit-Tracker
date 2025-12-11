import React, { createContext, useState, ReactNode } from 'react';
import habitsJson from '../data/habits.json';
import type { Habit, HabitStatus } from '../types/Habit';
import { isoDate } from '../utils/date';

type HabitsContextType = {
    habits: Habit[];
    addHabit: (habit: { title: string; time: string }) => void;
    markHabit: (id: string, status: 'completed' | 'missed') => void;
};

export const HabitsContext = createContext<HabitsContextType>({
    habits: [],
    addHabit: () => { },
    markHabit: () => { },
});

export const HabitsProvider = ({ children }: { children: ReactNode }) => {
    const [habits, setHabits] = useState<Habit[]>(
        habitsJson.map(h => ({
            ...h,
            history: h.history.map(e => ({
                date: e.date,
                status: e.status as 'completed' | 'missed' | 'pending',
            })),
            status: 'pending' as HabitStatus,
        }))
    );

    const addHabit = (habit: { title: string; time: string }) => {
        const newHabit: Habit = {
            id: Date.now().toString(),
            title: habit.title,
            time: habit.time,
            status: 'pending',
            history: [],
        };
        setHabits(prev => [newHabit, ...prev]);
    };

    const markHabit = (id: string, status: 'completed' | 'missed') => {
        const today = isoDate();
        setHabits(prev =>
            prev.map(h => {
                if (h.id !== id) return h;
                const historyCopy = [...h.history];
                const idx = historyCopy.findIndex(e => e.date === today);
                if (idx >= 0) historyCopy[idx].status = status;
                else historyCopy.push({ date: today, status });
                return { ...h, status, history: historyCopy };
            })
        );
    };

    return (
        <HabitsContext.Provider value={{ habits, addHabit, markHabit }}>
            {children}
        </HabitsContext.Provider>
    );
};
