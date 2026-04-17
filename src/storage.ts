import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit } from './types';

const STORAGE_KEY = '@habit_breaker_habits';

export async function loadHabits(): Promise<Habit[]> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

export async function saveHabits(habits: Habit[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}
