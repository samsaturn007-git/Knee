import { useActivity } from '@/context/ActivityContext';

export function useSimulatedData() {
    const { currentData, history } = useActivity();
    return { current: currentData, history };
}
