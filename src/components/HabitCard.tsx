import React from 'react';
import { Text, View, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import type { Habit } from '../types/Habit';
import { computeStreaksFromDates } from '../utils/streak';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS, interpolateColor } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

type Props = {
    habit: Habit;
    onMark: (id: string, status: 'completed' | 'missed') => void;
};

export default function HabitCard({ habit, onMark }: Props) {
    const { current, longest } = computeStreaksFromDates(
        habit.history
            .filter(h => h.status === "completed")
            .map(h => h.date)
    );
    const translateX = useSharedValue(0);
    const rotate = useSharedValue(0);
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => {
        const bg = interpolateColor(
            translateX.value,
            [-200, 0, 200],
            ['#fee2e2', '#ffffff', '#d1fae5']
        );
        return {
            transform: [
                { translateX: translateX.value },
                { rotate: `${rotate.value}deg` },
                { scale: scale.value },
            ],
            backgroundColor: bg,
        };
    });

    const pan = Gesture.Pan()
        .onChange(e => {
            translateX.value = e.translationX;
            rotate.value = e.translationX / 20;
        })
        .onEnd(e => {
            const tx = e.translationX;
            const threshold = 140;
            if (tx > threshold) {
                translateX.value = withSpring(500, {}, () => {
                    runOnJS(onMark)(habit.id, 'completed');
                    translateX.value = 0;
                    rotate.value = 0;
                });
            } else if (tx < -threshold) {
                translateX.value = withSpring(-500, {}, () => {
                    runOnJS(onMark)(habit.id, 'missed');
                    translateX.value = 0;
                    rotate.value = 0;
                });
            } else {
                translateX.value = withSpring(0);
                rotate.value = withSpring(0);
            }
        });

    return (
        <GestureDetector gesture={pan}>
            <Animated.View style={[styles.card, animatedStyle]}>
                <TouchableWithoutFeedback
                    onPressIn={() => (scale.value = withSpring(0.98))}
                    onPressOut={() => (scale.value = withSpring(1))}
                >
                    <View style={styles.inner}>
                        <View style={styles.row}>
                            <Text style={styles.title}>{habit.title}</Text>
                            <View style={styles.timeWrap}>
                                <Text style={styles.time}>{habit.time}</Text>
                            </View>
                        </View>

                        <View style={styles.row}>
                            <View>
                                <Text style={styles.streak}>🔥 {current}</Text>
                                <Text style={styles.small}>Best {longest}</Text>
                            </View>

                            <Text
                                style={[
                                    styles.status,
                                    habit.status === 'completed'
                                        ? styles.ok
                                        : habit.status === 'missed'
                                            ? styles.bad
                                            : styles.pending,
                                ]}
                            >
                                {habit.status.toUpperCase()}
                            </Text>
                        </View>

                        <Text style={styles.hint}>Swipe → Complete | ← Missed</Text>
                    </View>
                </TouchableWithoutFeedback>
            </Animated.View>
        </GestureDetector>
    );
}

const styles = StyleSheet.create({
    card: {
        marginHorizontal: 16,
        marginVertical: 10,
        borderRadius: 16,
        padding: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 6,
    },
    inner: { minHeight: 110, justifyContent: 'space-between' },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    title: { fontSize: 18, fontWeight: '700', color: '#111' },
    timeWrap: { backgroundColor: '#f3f4f6', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
    time: { fontSize: 13, color: '#374151' },
    streak: { fontWeight: '800', fontSize: 16 },
    small: { fontSize: 12, color: '#6b7280' },
    status: { fontWeight: '800', fontSize: 14 },
    ok: { color: '#059669' },
    bad: { color: '#dc2626' },
    pending: { color: '#f59e0b' },
    hint: { marginTop: 10, color: '#6b7280', fontSize: 12, textAlign: 'right' },
});
