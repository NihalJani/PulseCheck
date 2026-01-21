export interface WorkoutItem {
    id: string;
    task: string;
    isDone: boolean;
}

export interface AppSettings {
    intervalHours: number;
    silentPeriodStart: number; // Hour in 24h format (0-23)
    silentPeriodEnd: number;   // Hour in 24h format (0-23)
}

export interface AppState {
    settings: AppSettings;
    workoutList: WorkoutItem[];
    lastResetTimestamp: number; // UTC timestamp
}

export const DEFAULT_SETTINGS: AppSettings = {
    intervalHours: 4,
    silentPeriodStart: 23, // 11 PM
    silentPeriodEnd: 8,    // 8 AM
};

export const DEFAULT_WORKOUT_LIST: WorkoutItem[] = [
    { id: '1', task: '10 Pushups', isDone: false },
    { id: '2', task: '20 Squats', isDone: false },
    { id: '3', task: '30s Plank', isDone: false },
];
