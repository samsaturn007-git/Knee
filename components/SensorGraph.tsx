import { Colors } from '@/constants/theme';
import React from 'react';
import { Dimensions, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

interface SensorGraphProps {
    data: number[];
    label: string;
    color?: string;
}

export function SensorGraph({ data, label, color }: SensorGraphProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const theme = Colors[isDark ? 'dark' : 'light'];
    const chartColor = color || theme.primary;

    if (data.length === 0) return null;

    return (
        <View style={styles.container}>
            <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
            <LineChart
                data={{
                    labels: [], // Hide x-axis labels for clean look
                    datasets: [
                        {
                            data: data,
                            color: (opacity = 1) => chartColor, // optional
                        },
                    ],
                }}
                width={Dimensions.get('window').width - 64} // padding adjustment
                height={180}
                withDots={false}
                withInnerLines={false}
                withOuterLines={false}
                withVerticalLines={false}
                withHorizontalLines={true}
                yAxisInterval={1}
                chartConfig={{
                    backgroundColor: 'transparent',
                    backgroundGradientFrom: 'transparent',
                    backgroundGradientTo: 'transparent',
                    decimalPlaces: 0,
                    color: (opacity = 1) => chartColor,
                    labelColor: (opacity = 1) => theme.icon,
                    style: {
                        borderRadius: 16,
                    },
                    propsForDots: {
                        r: '0',
                    },
                }}
                bezier
                style={{
                    marginVertical: 8,
                    borderRadius: 16,
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 8,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
});
