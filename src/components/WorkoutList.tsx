import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useApp } from '../context/AppContext';
import { WorkoutItem } from '../types';

export const WorkoutList = () => {
    const { workoutList, toggleTask, removeTask } = useApp();

    const handleToggle = (id: string) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        toggleTask(id);
    };

    const renderItem = ({ item }: { item: WorkoutItem }) => (
        <View style={styles.itemContainer}>
            <TouchableOpacity
                style={[styles.checkbox, item.isDone && styles.checkboxChecked]}
                onPress={() => handleToggle(item.id)}
            >
                {item.isDone && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
            <Text style={[styles.taskText, item.isDone && styles.taskTextDone]}>
                {item.task}
            </Text>
            <TouchableOpacity onPress={() => removeTask(item.id)} style={styles.deleteButton}>
                <Text style={styles.deleteText}>×</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <FlatList
            data={workoutList}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
        />
    );
};

const styles = StyleSheet.create({
    listContent: {
        padding: 20,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    checkboxChecked: {
        backgroundColor: '#007AFF',
    },
    checkmark: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    taskText: {
        fontSize: 16,
        color: '#212529',
        flex: 1,
    },
    taskTextDone: {
        textDecorationLine: 'line-through',
        color: '#adb5bd',
    },
    deleteButton: {
        padding: 5,
    },
    deleteText: {
        fontSize: 20,
        color: '#dc3545',
    },
});
