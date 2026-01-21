import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, Text } from 'react-native';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { WorkoutList } from '../components/WorkoutList';
import { FAB } from '../components/FAB';
import { AddTaskModal } from '../components/AddTaskModal';
import { SettingsModal } from '../components/SettingsModal';
import { requestPermissions } from '../utils/notifications';

export const MainScreen = () => {
    const { addTask, settings, updateSettings } = useApp();
    const [isAddModalVisible, setAddModalVisible] = useState(false);
    const [isSettingsModalVisible, setSettingsModalVisible] = useState(false);

    useEffect(() => {
        // Request notification permissions on mount
        requestPermissions();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <Header />

            <View style={styles.content}>
                <WorkoutList />
            </View>

            <FAB onPress={() => setAddModalVisible(true)} />

            <TouchableOpacity
                style={styles.settingsButton}
                onPress={() => setSettingsModalVisible(true)}
            >
                <Text style={styles.settingsButtonText}>⚙️</Text>
            </TouchableOpacity>

            <AddTaskModal
                visible={isAddModalVisible}
                onClose={() => setAddModalVisible(false)}
                onAdd={addTask}
            />

            <SettingsModal
                visible={isSettingsModalVisible}
                onClose={() => setSettingsModalVisible(false)}
                settings={settings}
                onSave={updateSettings}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    content: {
        flex: 1,
    },
    settingsButton: {
        position: 'absolute',
        top: 50, // Adjust for status bar
        right: 20,
        padding: 10,
        zIndex: 10,
    },
    settingsButtonText: {
        fontSize: 24,
    },
});
