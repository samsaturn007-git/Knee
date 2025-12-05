import { SensorData } from '@/context/ActivityContext';
import { useAlerts } from '@/context/AlertContext';
import { useEffect, useRef } from 'react';

export function useSmartAlertLogic(data: SensorData) {
    const { addAlert } = useAlerts();
    const lastAlertTime = useRef<number>(0);
    const ALERT_COOLDOWN = 5000; // 5 seconds cooldown

    useEffect(() => {
        const now = Date.now();
        if (now - lastAlertTime.current < ALERT_COOLDOWN) return;

        if (data.stability < 40) {
            addAlert({
                type: 'fall',
                message: 'Fall detected! Stability dropped below critical levels.',
            });
            lastAlertTime.current = now;
        } else if (data.stability < 70) {
            addAlert({
                type: 'gait',
                message: 'Abnormal gait detected. Please check your posture.',
            });
            lastAlertTime.current = now;
        }

        if (data.pressure > 95) {
            addAlert({
                type: 'pressure',
                message: 'High pressure detected on knee joint.',
            });
            lastAlertTime.current = now;
        }
    }, [data, addAlert]);
}
