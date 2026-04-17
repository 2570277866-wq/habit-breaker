import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Habit } from '../types';
import { loadHabits, saveHabits } from '../storage';

interface Props {
  onHabitPress: (habit: Habit) => void;
  onAddPress: () => void;
  refreshKey: number;
}

function timeAgo(timestamp: number | null): string {
  if (!timestamp) return '从未记录';
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes} 分钟前`;
  if (hours < 24) return `${hours} 小时前`;
  if (days < 30) return `${days} 天前`;
  return new Date(timestamp).toLocaleDateString('zh-CN');
}

function getStreakColor(timestamp: number | null): string {
  if (!timestamp) return '#4CAF50';
  const days = (Date.now() - timestamp) / 86400000;
  if (days < 1) return '#4CAF50';
  if (days < 3) return '#8BC34A';
  if (days < 7) return '#FFC107';
  return '#FF5722';
}

export default function HomeScreen({ onHabitPress, onAddPress, refreshKey }: Props) {
  const [habits, setHabits] = useState<Habit[]>([]);

  const refresh = useCallback(async () => {
    const data = await loadHabits();
    setHabits(data.sort((a, b) => (a.lastDoneAt ?? 0) - (b.lastDoneAt ?? 0)));
  }, []);

  useEffect(() => { refresh(); }, [refresh, refreshKey]);

  const deleteHabit = (id: string) => {
    Alert.alert('删除习惯', '确定要删除这个习惯吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '删除',
        style: 'destructive',
        onPress: async () => {
          const updated = habits.filter((h) => h.id !== id);
          await saveHabits(updated);
          setHabits(updated);
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Habit }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onHabitPress(item)}
      onLongPress={() => deleteHabit(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.cardLeft}>
        <Text style={styles.icon}>{item.icon}</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.habitName}>{item.name}</Text>
          <Text style={styles.lastTime}>
            最后一次: {timeAgo(item.lastDoneAt)}
          </Text>
          {item.reminders.length > 0 && (
            <Text style={styles.reminderPreview} numberOfLines={1}>
              💡 {item.reminders[item.reminders.length - 1]}
            </Text>
          )}
        </View>
      </View>
      <View style={[styles.streakDot, { backgroundColor: getStreakColor(item.lastDoneAt) }]} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>戒掉坏习惯</Text>
        <Text style={styles.subtitle}>坚持就是胜利 💪</Text>
      </View>

      {habits.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🎯</Text>
          <Text style={styles.emptyText}>还没有添加习惯</Text>
          <Text style={styles.emptyHint}>点击下方 + 开始记录</Text>
        </View>
      ) : (
        <FlatList
          data={habits}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={onAddPress} activeOpacity={0.8}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#1A1A2E',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: { fontSize: 28, fontWeight: '700', color: '#FFF' },
  subtitle: { fontSize: 14, color: '#A8A8B3', marginTop: 4 },
  list: { padding: 16, paddingBottom: 100 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  icon: { fontSize: 36, marginRight: 14 },
  cardInfo: { flex: 1 },
  habitName: { fontSize: 18, fontWeight: '600', color: '#1A1A2E' },
  lastTime: { fontSize: 13, color: '#888', marginTop: 4 },
  reminderPreview: { fontSize: 12, color: '#666', marginTop: 4, fontStyle: 'italic' },
  streakDot: { width: 12, height: 12, borderRadius: 6, marginLeft: 10 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 18, color: '#888', fontWeight: '500' },
  emptyHint: { fontSize: 14, color: '#AAA', marginTop: 8 },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E94560',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#E94560',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  fabText: { fontSize: 28, color: '#FFF', fontWeight: '300', marginTop: -2 },
});
