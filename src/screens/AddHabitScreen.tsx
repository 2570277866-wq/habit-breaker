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

const ICONS = ['🚬', '🍺', '🥤', '🍔', '🛋️', '📱', '🎮', '🛒', '💊', '😤', '😴', '🧟'];

interface Props {
  onBack: () => void;
  onSaved: () => void;
}

export default function AddHabitScreen({ onBack, onSaved }: Props) {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🚬');
  const [reminder, setReminder] = useState('');

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('提示', '请输入习惯名称');
      return;
    }
    const habits = await loadHabits();
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: name.trim(),
      icon,
      lastDoneAt: null,
      reminders: reminder.trim() ? [reminder.trim()] : [],
      createdAt: Date.now(),
    };
    habits.push(newHabit);
    await saveHabits(habits);
    onSaved();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← 返回</Text>
        </TouchableOpacity>
        <Text style={styles.title}>添加坏习惯</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.label}>选择图标</Text>
        <View style={styles.iconGrid}>
          {ICONS.map((ic) => (
            <TouchableOpacity
              key={ic}
              style={[styles.iconItem, icon === ic && styles.iconSelected]}
              onPress={() => setIcon(ic)}
            >
              <Text style={styles.iconText}>{ic}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>习惯名称</Text>
        <TextInput
          style={styles.input}
          placeholder="例如：抽烟、熬夜、吃宵夜..."
          placeholderTextColor="#AAA"
          value={name}
          onChangeText={setName}
          maxLength={20}
        />

        <Text style={styles.label}>提醒自己（可选）</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="写下提醒自己的话，让自己不再犯..."
          placeholderTextColor="#AAA"
          value={reminder}
          onChangeText={setReminder}
          multiline
          maxLength={200}
        />

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
          <Text style={styles.saveBtnText}>保存</Text>
        </TouchableOpacity>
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
  title: { fontSize: 20, fontWeight: '600', color: '#FFF' },
  body: { flex: 1 },
  bodyContent: { padding: 20 },
  label: { fontSize: 15, fontWeight: '600', color: '#333', marginBottom: 10, marginTop: 16 },
  iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  iconItem: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  iconSelected: { borderColor: '#E94560', backgroundColor: '#FFF0F3' },
  iconText: { fontSize: 28 },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#333',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  saveBtn: {
    backgroundColor: '#E94560',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 40,
  },
  saveBtnText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
});
