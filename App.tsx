import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Habit } from './src/types';
import HomeScreen from './src/screens/HomeScreen';
import AddHabitScreen from './src/screens/AddHabitScreen';
import HabitDetailScreen from './src/screens/HabitDetailScreen';

type Screen = 'home' | 'add' | 'detail';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const goHome = () => {
    setScreen('home');
    setSelectedHabit(null);
    setRefreshKey((k) => k + 1);
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />
      {screen === 'home' && (
        <HomeScreen
          onHabitPress={(habit) => {
            setSelectedHabit(habit);
            setScreen('detail');
          }}
          onAddPress={() => setScreen('add')}
          refreshKey={refreshKey}
        />
      )}
      {screen === 'add' && <AddHabitScreen onBack={goHome} onSaved={goHome} />}
      {screen === 'detail' && selectedHabit && (
        <HabitDetailScreen habit={selectedHabit} onBack={goHome} onUpdated={goHome} />
      )}
    </View>
  );
}
