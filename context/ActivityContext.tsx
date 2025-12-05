import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type ActivityMode = 'resting' | 'walking' | 'running' | 'rehab';

export interface SensorData {
    kneeAngle: number;
    pressure: number;
    stability: number;
    cadence: number;
    stepCount: number;
    timestamp: number;
}

interface ActivityContextType {
    mode: ActivityMode;
    setMode: (mode: ActivityMode) => void;
    sessionStartTime: number;
    duration: number; // in seconds
    currentData: SensorData;
    history: SensorData[];
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export function ActivityProvider({ children }: { children: ReactNode }) {
    const [mode, setModeState] = useState<ActivityMode>('walking');
    const [sessionStartTime, setSessionStartTime] = useState(Date.now());
    const [duration, setDuration] = useState(0);

    const [currentData, setCurrentData] = useState<SensorData>({
        kneeAngle: 0,
        pressure: 0,
        stability: 100,
        cadence: 0,
        stepCount: 0,
        timestamp: Date.now(),
    });

    const [history, setHistory] = useState<SensorData[]>([]);

    // Update duration every second
    useEffect(() => {
        const interval = setInterval(() => {
            setDuration(Math.floor((Date.now() - sessionStartTime) / 1000));
        }, 1000);
        return () => clearInterval(interval);
    }, [sessionStartTime]);

    const setMode = (newMode: ActivityMode) => {
        setModeState(newMode);
        setSessionStartTime(Date.now());
        setDuration(0);
        // Reset steps or keep them? Let's keep total steps but maybe reset session steps if we tracked them.
        // For now, we just continue the simulation with new parameters.
    };

    // Simulation Logic
    useEffect(() => {
        let steps = currentData.stepCount;
        const interval = setInterval(() => {
            setCurrentData((prev) => {
                const time = Date.now();
                let angle = 0;
                let pressure = 0;
                let stability = 100;
                let cadence = 0;

                switch (mode) {
                    case 'resting':
                        angle = 5 + Math.sin(time / 2000) * 2;
                        pressure = 5 + Math.random() * 5;
                        stability = 98 + Math.random() * 2;
                        cadence = 0;
                        break;
                    case 'walking':
                        angle = 30 + 30 * Math.sin(time / 500);
                        pressure = angle < 20 ? 80 + Math.random() * 20 : 10 + Math.random() * 10;
                        stability = Math.random() > 0.95 ? 70 + Math.random() * 20 : 95 + Math.random() * 5;
                        cadence = 100 + Math.sin(time / 2000) * 10;
                        break;
                    case 'running':
                        angle = 45 + 45 * Math.sin(time / 300);
                        pressure = angle < 20 ? 120 + Math.random() * 30 : 20 + Math.random() * 10;
                        stability = Math.random() > 0.90 ? 60 + Math.random() * 30 : 90 + Math.random() * 10;
                        cadence = 160 + Math.sin(time / 1000) * 20;
                        break;
                    case 'rehab':
                        angle = 45 + 45 * Math.sin(time / 2000);
                        pressure = 30 + Math.random() * 10;
                        stability = 90 + Math.random() * 10;
                        cadence = 0;
                        break;
                }

                if ((mode === 'walking' || mode === 'running') && Math.sin(time / (mode === 'running' ? 300 : 500)) > 0.95 && Math.sin((time - 100) / (mode === 'running' ? 300 : 500)) <= 0.95) {
                    steps += 1;
                }

                const newData = {
                    kneeAngle: Math.abs(angle),
                    pressure,
                    stability,
                    cadence,
                    stepCount: steps,
                    timestamp: time,
                };

                setHistory((prevHistory) => {
                    const newHistory = [...prevHistory, newData];
                    if (newHistory.length > 20) newHistory.shift();
                    return newHistory;
                });

                return newData;
            });
        }, 100);

        return () => clearInterval(interval);
    }, [mode]);

    return (
        <ActivityContext.Provider value={{ mode, setMode, sessionStartTime, duration, currentData, history }}>
            {children}
        </ActivityContext.Provider>
    );
}

export function useActivity() {
    const context = useContext(ActivityContext);
    if (context === undefined) {
        throw new Error('useActivity must be used within an ActivityProvider');
    }
    return context;
}
