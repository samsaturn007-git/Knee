import { Colors } from '@/constants/theme';
import { Alert, useAlerts } from '@/context/AlertContext';
import { BlurView } from 'expo-blur';
import { Activity, AlertTriangle, Check, Info, X } from 'lucide-react-native';
import React from 'react';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

interface NotificationCenterProps {
    visible: boolean;
    onClose: () => void;
}

export function NotificationCenter({ visible, onClose }: NotificationCenterProps) {
    const { alerts, markAsRead, clearAlerts } = useAlerts();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const theme = Colors[isDark ? 'dark' : 'light'];

    const getIcon = (type: Alert['type']) => {
        switch (type) {
            case 'fall': return <AlertTriangle color="#ef4444" size={24} />;
            case 'gait': return <Activity color="#f59e0b" size={24} />;
            case 'pressure': return <Activity color="#ef4444" size={24} />;
            default: return <Info color={theme.primary} size={24} />;
        }
    };

    const renderItem = ({ item }: { item: Alert }) => (
        <TouchableOpacity
            style={[
                styles.alertItem,
                { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' },
                !item.read && { borderLeftWidth: 4, borderLeftColor: theme.primary }
            ]}
            onPress={() => markAsRead(item.id)}
        >
            <View style={styles.alertIcon}>{getIcon(item.type)}</View>
            <View style={styles.alertContent}>
                <Text style={[styles.alertMessage, { color: theme.text }]}>{item.message}</Text>
                <Text style={[styles.alertTime, { color: theme.icon }]}>
                    {new Date(item.timestamp).toLocaleTimeString()}
                </Text>
            </View>
            {!item.read && <View style={[styles.dot, { backgroundColor: theme.primary }]} />}
        </TouchableOpacity>
    );

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <BlurView intensity={isDark ? 80 : 90} tint={isDark ? 'dark' : 'light'} style={styles.container}>
                <View style={[styles.content, { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.9)' : 'rgba(255, 255, 255, 0.9)' }]}>
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.text }]}>Notifications</Text>
                        <View style={styles.headerActions}>
                            <TouchableOpacity onPress={clearAlerts} style={styles.clearButton}>
                                <Text style={[styles.clearText, { color: theme.icon }]}>Clear All</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                <X color={theme.text} size={24} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <FlatList
                        data={alerts}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.list}
                        ListEmptyComponent={
                            <View style={styles.emptyState}>
                                <Check color={theme.success} size={48} />
                                <Text style={[styles.emptyText, { color: theme.icon }]}>All caught up!</Text>
                            </View>
                        }
                    />
                </View>
            </BlurView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    content: {
        height: '80%',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    clearButton: {
        padding: 4,
    },
    clearText: {
        fontSize: 14,
    },
    closeButton: {
        padding: 4,
    },
    list: {
        paddingBottom: 40,
    },
    alertItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    alertIcon: {
        marginRight: 12,
    },
    alertContent: {
        flex: 1,
    },
    alertMessage: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 4,
    },
    alertTime: {
        fontSize: 12,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginLeft: 8,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 60,
    },
    emptyText: {
        marginTop: 16,
        fontSize: 16,
    },
});
