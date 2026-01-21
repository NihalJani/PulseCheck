import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { AppSettings } from '../types';

interface SettingsModalProps {
    visible: boolean;
    onClose: () => void;
    settings: AppSettings;
    onSave: (settings: AppSettings) => void;
}

export const SettingsModal = ({ visible, onClose, settings, onSave }: SettingsModalProps) => {
    const [localSettings, setLocalSettings] = useState<AppSettings>(settings);

    useEffect(() => {
        setLocalSettings(settings);
    }, [settings, visible]);

    const handleSave = () => {
        onSave(localSettings);
        onClose();
    };

    const updateField = (field: keyof AppSettings, value: string) => {
        const num = parseInt(value, 10);
        if (!isNaN(num)) {
            setLocalSettings(prev => ({ ...prev, [field]: num }));
        }
    };

    return (
        <Modal visible={visible} transparent animationType="slide">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.centeredView}
            >
                <View style={styles.modalView}>
                    <Text style={styles.modalTitle}>Settings</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Interval (Hours)</Text>
                        <TextInput
                            style={styles.input}
                            keyboardType="numeric"
                            value={localSettings.intervalHours.toString()}
                            onChangeText={v => updateField('intervalHours', v)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Silent Start (0-23)</Text>
                        <TextInput
                            style={styles.input}
                            keyboardType="numeric"
                            value={localSettings.silentPeriodStart.toString()}
                            onChangeText={v => updateField('silentPeriodStart', v)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Silent End (0-23)</Text>
                        <TextInput
                            style={styles.input}
                            keyboardType="numeric"
                            value={localSettings.silentPeriodEnd.toString()}
                            onChangeText={v => updateField('silentPeriodEnd', v)}
                        />
                    </View>

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity style={[styles.button, styles.buttonCancel]} onPress={onClose}>
                            <Text style={styles.textStyle}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button, styles.buttonSave]} onPress={handleSave}>
                            <Text style={styles.textStyle}>Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        width: '85%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        marginBottom: 20,
        textAlign: 'center',
        fontSize: 22,
        fontWeight: 'bold',
    },
    inputGroup: {
        marginBottom: 15,
    },
    label: {
        marginBottom: 5,
        fontSize: 14,
        color: '#495057',
    },
    input: {
        width: '100%',
        height: 40,
        borderColor: '#ced4da',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    button: {
        borderRadius: 10,
        padding: 12,
        elevation: 2,
        width: '45%',
        alignItems: 'center',
    },
    buttonCancel: {
        backgroundColor: '#6c757d',
    },
    buttonSave: {
        backgroundColor: '#007AFF',
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
});
