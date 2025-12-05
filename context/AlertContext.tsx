import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface Alert {
    id: string;
    type: 'fall' | 'gait' | 'pressure' | 'info';
    message: string;
    timestamp: number;
    read: boolean;
}

interface AlertContextType {
    alerts: Alert[];
    addAlert: (alert: Omit<Alert, 'id' | 'timestamp' | 'read'>) => void;
    markAsRead: (id: string) => void;
    clearAlerts: () => void;
    unreadCount: number;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function AlertProvider({ children }: { children: ReactNode }) {
    const [alerts, setAlerts] = useState<Alert[]>([]);

    const addAlert = (newAlert: Omit<Alert, 'id' | 'timestamp' | 'read'>) => {
        const alert: Alert = {
            ...newAlert,
            id: Math.random().toString(36).substr(2, 9),
            timestamp: Date.now(),
            read: false,
        };
        setAlerts((prev) => [alert, ...prev]);
    };

    const markAsRead = (id: string) => {
        setAlerts((prev) =>
            prev.map((alert) =>
                alert.id === id ? { ...alert, read: true } : alert
            )
        );
    };

    const clearAlerts = () => {
        setAlerts([]);
    };

    const unreadCount = alerts.filter((a) => !a.read).length;

    return (
        <AlertContext.Provider value={{ alerts, addAlert, markAsRead, clearAlerts, unreadCount }}>
            {children}
        </AlertContext.Provider>
    );
}

export function useAlerts() {
    const context = useContext(AlertContext);
    if (context === undefined) {
        throw new Error('useAlerts must be used within an AlertProvider');
    }
    return context;
}
