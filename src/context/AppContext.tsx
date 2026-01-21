import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AppState as AppStateType, AppSettings, WorkoutItem, DEFAULT_SETTINGS } from '../types';
import { loadState, saveState } from '../utils/storage';
import { scheduleNextPulse } from '../utils/notifications';
import { AppState as NativeAppState } from 'react-native';

interface AppContextType {
    settings: AppSettings;
    workoutList: WorkoutItem[];
    lastResetTimestamp: number;
    isLoading: boolean;
    updateSettings: (newSettings: AppSettings) => Promise<void>;
    toggleTask: (id: string) => void;
    addTask: (task: string) => void;
    removeTask: (id: string) => void;
    manualReset: () => void; // For debugging or manual trigger
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [state, setState] = useState<AppStateType>({
        settings: DEFAULT_SETTINGS,
        workoutList: [],
        lastResetTimestamp: Date.now(),
    });
    const [isLoading, setIsLoading] = useState(true);

    // Load state on mount
    useEffect(() => {
        const init = async () => {
            const loadedState = await loadState();
            setState(loadedState);
            setIsLoading(false);

            // Schedule initial pulse if needed or ensure one is scheduled
            // For now, we assume scheduling happens on reset or settings change
        };
        init();
    }, []);

    // Save state whenever it changes
    useEffect(() => {
        if (!isLoading) {
            saveState(state);
        }
    }, [state, isLoading]);

    // Check for reset on foreground
    useEffect(() => {
        const subscription = NativeAppState.addEventListener('change', nextAppState => {
            if (nextAppState === 'active' && !isLoading) {
                checkAndResetIfNeeded();
            }
        });

        return () => {
            subscription.remove();
        };
    }, [isLoading, state.lastResetTimestamp, state.settings]);

    const checkAndResetIfNeeded = () => {
        const now = Date.now();
        const elapsed = now - state.lastResetTimestamp;
        const intervalMs = state.settings.intervalHours * 60 * 60 * 1000;

        if (elapsed >= intervalMs) {
            performReset();
        }
    };

    const performReset = async () => {
        const now = Date.now();
        const nextPulse = await scheduleNextPulse(state.settings);

        setState(prev => ({
            ...prev,
            lastResetTimestamp: now,
            workoutList: prev.workoutList.map(item => ({ ...item, isDone: false })),
        }));
    };

    const updateSettings = async (newSettings: AppSettings) => {
        setState(prev => ({ ...prev, settings: newSettings }));
        // Reschedule based on new settings
        await scheduleNextPulse(newSettings);
    };

    const toggleTask = (id: string) => {
        setState(prev => ({
            ...prev,
            workoutList: prev.workoutList.map(item =>
                item.id === id ? { ...item, isDone: !item.isDone } : item
            ),
        }));
    };

    const addTask = (task: string) => {
        const newItem: WorkoutItem = {
            id: Date.now().toString(),
            task,
            isDone: false,
        };
        setState(prev => ({
            ...prev,
            workoutList: [...prev.workoutList, newItem],
        }));
    };

    const removeTask = (id: string) => {
        setState(prev => ({
            ...prev,
            workoutList: prev.workoutList.filter(item => item.id !== id),
        }));
    };

    return (
        <AppContext.Provider
            value={{
                settings: state.settings,
                workoutList: state.workoutList,
                lastResetTimestamp: state.lastResetTimestamp,
                isLoading,
                updateSettings,
                toggleTask,
                addTask,
                removeTask,
                manualReset: performReset,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
