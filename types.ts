
export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
}

export interface Inspiration {
  id: string;
  content: string;
  category: string;
  createdAt: number;
}

export interface JournalEntry {
  date: string; // ISO format
  content: string;
  mood: string;
  aiInsight?: string;
}

export interface AppState {
  tasks: Task[];
  inspirations: Inspiration[];
  journal: Record<string, JournalEntry>;
  currentDate: string;
}
