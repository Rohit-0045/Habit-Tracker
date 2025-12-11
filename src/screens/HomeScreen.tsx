import React, { useContext, useMemo } from 'react';
import { FlatList, View } from 'react-native';
import { HabitsContext } from '../context/HabitsContext';
import HabitCard from '../components/HabitCard';

export default function HomeScreen() {
    const { habits, markHabit } = useContext(HabitsContext);

    const sorted = useMemo(() => [...habits].sort((a, b) => a.time.localeCompare(b.time)), [habits]);

    return (
        <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
            <FlatList
                data={sorted}
                keyExtractor={item => item.id}
                renderItem={({ item }) => <HabitCard habit={item} onMark={markHabit} />}
                contentContainerStyle={{ paddingBottom: 40 }}
            />
        </View>
    );
}
