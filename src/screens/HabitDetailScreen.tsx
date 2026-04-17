import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Habit } from '../types';
import { loadHabits, saveHabits } from '../storage';

interface Props {
  habit: Habit;
  onBack: () => void;
  onUpdated: () => void;
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getDaysSince(ts: number | null): number | null {
  if (!ts) return null;
  return Math.floor((Date.now() - ts) / 86400000);
}

export default function HabitDetailScreen({ habit, onBack, onUpdated }: Props) {
  const [newReminder, setNewReminder] = useState('');
  const [reminders, setReminders] = useState(habit.reminders);
  const [lastDoneAt, setLastDoneAt] = useState(habit.lastDoneAt);

  const daysSince = getDaysSince(lastDoneAt);

  const recordRelapse = async () => {
    Alert.alert(
      '记录复发',
      '你确定又做了这个坏习惯吗？不要气馁，继续加油！',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确认记录',
          style: 'destructive',
          onPress: async () => {
            const now = Date.now();
            setLastDoneAt(now);
            const habits = await loadHabits();
            const idx = habits.findIndex((h) => h.id === habit.id);
            if (idx !== -1) {
              habits[idx].lastDoneAt = now;
              await saveHabits(habits);
            }
          },
        },
      ]
    );
  };

  const addReminder = async () => {
    if (!newReminder.trim()) return;
    const updated = [...reminders, newReminder.trim()];
    setReminders(updated);
    setNewReminder('');
    const habits = await loadHabits();
    const idx = habits.findIndex((h) => h.id === habit.id);
    if (idx !== -1) {
      habits[idx].reminders = updated;
      await saveHabits(habits);
    }
  };

  const deleteReminder = async (index: number) => {
    const updated = reminders.filter((_, i) => i !== index);
    setReminders(updated);
    const habits = await loadHabits();
    const idx = habits.findIndex((h) => h.id === habit.id);
    if (idx !== -1) {
      habits[idx].reminders = updated;
      await saveHabits(habits);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← 返回</Text>
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>
          {habit.icon} {habit.name}
        </Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <View style={styles.statusCard}>
          {lastDoneAt ? (
            <>
              <Text style={styles.daysCount}>{daysSince}</Text>
              <Text style={styles.daysLabel}>
                {daysSince === 0 ? '今天又犯了 😢' : '天没犯了 🎉'}
              </Text>
              <Text style={styles.lastTime}>
                最后一次: {formatDate(lastDoneAt)}
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.daysCount}>✨</Text>
              <Text style={styles.daysLabel}>还没记录过，继续保持！</Text>
            </>
          )}
        </View>

        <TouchableOpacity style={styles.relaceBtn} onPress={recordRelapse} activeOpacity={0.8}>
          <Text style={styles.relaceBtnText}>😔 我又犯了</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>💡 提醒自己</Text>
        <Text style={styles.sectionHint}>写下激励自己的话，每次想犯的时候看看</Text>

        {reminders.length > 0 && (
          <View style={styles.remindersList}>
            {reminders.map((r, i) => (
              <View key={i} style={styles.reminderItem}>
                <Text style={styles.reminderText}>{r}</Text>
                <TouchableOpacity onPress={() => deleteReminder(i)}>
                  <Text style={styles.deleteBtn}>×</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <View style={styles.addRow}>
          <TextInput
            style={styles.reminderInput}
            placeholder="写一句提醒自己的话..."
            placeholderTextColor="#AAA"
            value={newReminder}
            onChangeText={setNewReminder}
            maxLength={100}
          />
          <TouchableOpacity
            style={[styles.addBtn, !newReminder.trim() && styles.addBtnDisabled]}
            onPress={addReminder}
            disabled={!newReminder.trim()}
          >
            <Text style={styles.addBtnText}>添加</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#1A1A2E',
    paddingTop: 56,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: { padding: 4 },
  backText: { color: '#A8A8B3', fontSize: 16 },
  title: { fontSize: 20, fontWeight: '600', color: '#FFF', flex: 1, textAlign: 'center' },
  body: { flex: 1 },
  bodyContent: { padding: 20, paddingBottom: 40 },
  statusCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  daysCount: { fontSize: 56, fontWeight: '700', color: '#1A1A2E' },
  daysLabel: { fontSize: 18, color: '#555', marginTop: 8, fontWeight: '500' },
  lastTime: { fontSize: 13, color: '#999', marginTop: 8 },
  relaceBtn: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: '#E94560',
  },
  relaceBtnText: { color: '#E94560', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A2E' },
  sectionHint: { fontSize: 13, color: '#999', marginTop: 4 },
  remindersList: { marginTop: 14 },
  reminderItem: {
    backgroundColor: '#FFF9E6',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  reminderText: { flex: 1, fontSize: 15, color: '#333', lineHeight: 22 },
  deleteBtn: { fontSize: 22, color: '#CCC', marginLeft: 10, padding: 4 },
  addRow: { flexDirection: 'row', marginTop: 12, gap: 10 },
  reminderInput: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: '#333',
  },
  addBtn: {
    backgroundColor: '#E94560',
    borderRadius: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  addBtnDisabled: { backgroundColor: '#CCC' },
  addBtnText: { color: '#FFF', fontSize: 15, fontWeight: '600' },
});
