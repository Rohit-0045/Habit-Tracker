import React, { useState, useContext, useCallback, useEffect } from 'react';
import { SafeAreaView, Text, View, TouchableOpacity, Modal, StyleSheet, FlatList } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { lastNDates, isoDate } from '../utils/date';
import { HabitsContext } from '../context/HabitsContext';
import { useFocusEffect } from '@react-navigation/native';
import type { Habit } from '../types/Habit';

export default function HistoryScreen() {
    const { habits } = useContext(HabitsContext);

    const [days, setDays] = useState<string[]>(lastNDates(7));
    const [selectedDay, setSelectedDay] = useState<string | null>(null);
    const [refresh, setRefresh] = useState(0); // force re-render

    // Recompute days whenever screen is focused
    useFocusEffect(
        useCallback(() => {
            // setDays(lastNDates(7));
            // setSelectedDay(null);
            setRefresh(r => r + 1);

        }, [])
    );

    // Force modal re-render whenever habits change
    useEffect(() => {
        setRefresh(r => r + 1);
    }, [habits]);

    const statusFor = (habit: Habit, iso: string): 'completed' | 'missed' | 'pending' => {
        const entry = habit.history.find(e => e.date === iso);
        if (entry) return entry.status;
        // Only mark past days as missed if no history
        return iso < isoDate() ? 'missed' : 'pending';
    };

    const renderStatusIcon = (status: 'completed' | 'missed' | 'pending') => {
        let name = 'ellipse-outline';
        let color = '#f59e0b';
        if (status === 'completed') { name = 'checkmark-circle'; color = '#059669'; }
        else if (status === 'missed') { name = 'close-circle'; color = '#dc2626'; }
        return <Ionicons name={name} size={20} color={color} style={{ marginRight: 4 }} />;
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB', padding: 16 }}>
            <Text style={styles.header}>Last 7 Days</Text>

            <FlatList
                data={days}
                keyExtractor={(d) => d}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 12 }}
                extraData={refresh} // re-render when habits change
                renderItem={({ item }) => {
                    const isSelected = selectedDay === item;
                    return (
                        <TouchableOpacity
                            style={[styles.dayCard, isSelected && styles.selectedDayCard]}
                            onPress={() => setSelectedDay(item)}
                        >
                            <Text style={styles.dayText}>
                                {new Date(item).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' })}
                            </Text>
                            <View style={{ marginTop: 6 }}>
                                {habits.map(h => {
                                    const s = statusFor(h, item);
                                    return (
                                        <View key={h.id} style={styles.iconRow}>
                                            {renderStatusIcon(s)}
                                            <Text style={styles.habitTitle}>{h.title}</Text>
                                        </View>
                                    );
                                })}
                            </View>
                        </TouchableOpacity>
                    );
                }}
                contentContainerStyle={{ paddingVertical: 16 }}
            />

            <Modal visible={!!selectedDay} transparent animationType="fade">
                <View style={styles.modalBg}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalHeader}>Habits on {selectedDay}</Text>
                        {habits.map(h => {
                            const s = statusFor(h, selectedDay || isoDate());
                            return (
                                <View key={h.id} style={styles.modalRow}>
                                    <Text style={styles.modalHabitTitle}>{h.title}</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        {renderStatusIcon(s)}
                                        <Text style={{ fontWeight: '700' }}>
                                            {s === 'completed' ? 'Completed' : s === 'missed' ? 'Missed' : 'Pending'}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                        <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedDay(null)}>
                            <Text style={{ color: '#5A4BFF', fontWeight: '700' }}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: { fontSize: 24, fontWeight: '800', color: '#0f172a' },
    dayCard: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 12, elevation: 4, marginHorizontal: 4 },
    selectedDayCard: { borderWidth: 2, borderColor: '#5A4BFF' },
    dayText: { fontWeight: '700', fontSize: 16, marginBottom: 4 },
    iconRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 2 },
    habitTitle: { fontSize: 14, color: '#374151' },
    modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.32)', justifyContent: 'center', padding: 16 },
    modalCard: { backgroundColor: '#fff', borderRadius: 12, padding: 20, maxHeight: '80%' },
    modalHeader: { fontWeight: '800', fontSize: 18 },
    modalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
    modalHabitTitle: { fontWeight: '600', fontSize: 16, color: '#111' },
    closeBtn: { alignSelf: 'flex-end', marginTop: 12 },
});
