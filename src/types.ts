export interface Habit {
  id: string;
  name: string;
  icon: string;
  lastDoneAt: number | null;
  reminders: string[];
  createdAt: number;
}
