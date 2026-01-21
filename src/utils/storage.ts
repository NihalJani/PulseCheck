import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, DEFAULT_SETTINGS, DEFAULT_WORKOUT_LIST } from '../types';

const STORAGE_KEY = '@pulsecheck_state_v1';

export const loadState = async (): Promise<AppState> => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (jsonValue != null) {
            const parsed = JSON.parse(jsonValue);
            // Merge with defaults to handle potential schema updates or missing fields
            return {
                settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
                workoutList: parsed.workoutList || DEFAULT_WORKOUT_LIST,
                lastResetTimestamp: parsed.lastResetTimestamp || Date.now(),
            };
        }
    } catch (e) {
        console.error('Failed to load state', e);
    }

    // Return default state if nothing found or error
    return {
        settings: DEFAULT_SETTINGS,
        workoutList: DEFAULT_WORKOUT_LIST,
        lastResetTimestamp: Date.now(),
    };
};

export const saveState = async (state: AppState): Promise<void> => {
    try {
        const jsonValue = JSON.stringify(state);
        await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
        console.error('Failed to save state', e);
    }
};

export const clearState = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (e) {
        console.error('Failed to clear state', e);
    }
}
