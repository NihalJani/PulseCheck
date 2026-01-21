import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';

export const Header = () => {
    const { lastResetTimestamp, settings } = useApp();
    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            const intervalMs = settings.intervalHours * 60 * 60 * 1000;
            const nextPulse = lastResetTimestamp + intervalMs;
            const diff = nextPulse - now;

            if (diff <= 0) {
                setTimeLeft('Ready for Pulse!');
            } else {
                const hours = Math.floor(diff / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);
                setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [lastResetTimestamp, settings.intervalHours]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Next Pulse In:</Text>
            <Text style={styles.timer}>{timeLeft}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f8f9fa',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    title: {
        fontSize: 14,
        color: '#6c757d',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    timer: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#212529',
        marginTop: 5,
    },
});
