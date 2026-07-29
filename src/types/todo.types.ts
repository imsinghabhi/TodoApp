export type PriorityLevel = 'low' | 'medium' | 'high';

export interface TodoList {
  id: string;
  userId: string;
  title: string;
  description?: string;
  color: string;
  icon: string;
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TodoItem {
  id: string;
  listId: string;
  userId: string;
  title: string;
  isCompleted: boolean;
  priority: PriorityLevel;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TodoStats {
  totalLists: number;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
}
