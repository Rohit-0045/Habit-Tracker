// ListScreen.tsx
import React, { useContext, useState } from 'react';
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, TextInput, Modal, StyleSheet } from 'react-native';
import { HabitsContext } from '../context/HabitsContext';

export default function ListScreen() {
    const { habits, addHabit } = useContext(HabitsContext);
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [time, setTime] = useState('');

    const handleAdd = () => {
        if (!title.trim() || !time.trim()) return;
        addHabit({ title: title.trim(), time: time.trim() });
        setTitle('');
        setTime('');
        setOpen(false);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
            <FlatList
                data={habits}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={{ padding: 16, backgroundColor: '#fff', margin: 8, borderRadius: 12, elevation: 3 }}>
                        <Text style={{ fontWeight: '700' }}>{item.title}</Text>
                        <Text>{item.time}</Text>
                    </View>
                )}
            />
            <TouchableOpacity style={styles.fab} onPress={() => setOpen(true)}>
                <Text style={{ color: '#fff', fontWeight: '800' }}>＋ Add</Text>
            </TouchableOpacity>

            <Modal visible={open} transparent animationType="slide">
                <View style={styles.modalBg}>
                    <View style={styles.modalCard}>
                        <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={styles.input} />
                        <TextInput placeholder="Time" value={time} onChangeText={setTime} style={styles.input} />
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 25 }}>
                            <TouchableOpacity style={styles.cancel} onPress={() => setOpen(false)}>
                                <Text>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.save} onPress={handleAdd}>
                                <Text style={{ color: '#fff' }}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    row: {
        backgroundColor: '#fff',
        marginHorizontal: 16, marginVertical: 8,
        padding: 14,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'space-between', alignItems: 'center', elevation: 3,
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 30,
        backgroundColor: '#5A4BFF',
        padding: 14, borderRadius: 999,
        elevation: 6
    },
    modalBg: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.28)'
    },
    modalCard: {
        backgroundColor: '#fff',
        padding: 20,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16
    },
    input: {
        borderWidth: 1,
        borderColor: '#e5e7eb',
        padding: 12,
        borderRadius: 8,
        marginTop: 12
    },
    cancel: {
        padding: 12,
        borderRadius: 8,
        backgroundColor: '#f3f4f6',
        minWidth: 110,
        alignItems: 'center'
    },
    save: {
        padding: 12,
        borderRadius: 8,
        backgroundColor: '#5A4BFF',
        minWidth: 110,
        alignItems: 'center'
    },

});