import * as Notifications from 'expo-notifications';
import { AppSettings } from '../types';

// Configure notification handler
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

export const requestPermissions = async (): Promise<boolean> => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }

    return finalStatus === 'granted';
};

export const scheduleNextPulse = async (settings: AppSettings) => {
    // Cancel all existing notifications to avoid duplicates
    await Notifications.cancelAllScheduledNotificationsAsync();

    const now = new Date();
    let nextPulse = new Date(now.getTime() + settings.intervalHours * 60 * 60 * 1000);

    // Check for Silent Period
    const silentStartHour = settings.silentPeriodStart;
    const silentEndHour = settings.silentPeriodEnd;

    // Helper to check if a time is within the silent window
    // Handling wrap-around (e.g., 23:00 to 08:00)
    const isSilent = (date: Date) => {
        const hour = date.getHours();
        if (silentStartHour > silentEndHour) {
            // Example: 23 to 8. Silent if hour >= 23 OR hour < 8
            return hour >= silentStartHour || hour < silentEndHour;
        } else {
            // Example: 1 to 5. Silent if hour >= 1 AND hour < 5
            return hour >= silentStartHour && hour < silentEndHour;
        }
    };

    if (isSilent(nextPulse)) {
        // Fast-forward to silentEndHour
        // We need to set the time to silentEndHour of the *relevant* day.
        // If nextPulse is today inside the silent window (e.g. 2AM and window ends at 8AM), set to today 8AM.
        // If nextPulse is tonight (e.g. 11:30PM and window starts at 11PM), set to tomorrow 8AM.

        const targetDate = new Date(nextPulse);
        targetDate.setHours(silentEndHour, 0, 0, 0);

        // If targetDate is before nextPulse (meaning we went back in time because we just set the hour), add a day.
        // Example: nextPulse is 23:30 today. silentEnd is 8. targetDate becomes 8:00 today (past).
        // We want 8:00 tomorrow.
        if (targetDate <= nextPulse) {
            targetDate.setDate(targetDate.getDate() + 1);
        }

        nextPulse = targetDate;
    }

    // Schedule the notification
    await Notifications.scheduleNotificationAsync({
        content: {
            title: "PulseCheck",
            body: "Time for your interval workout! Open to complete your checklist.",
            sound: true,
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: nextPulse,
        },
    });

    return nextPulse;
};
