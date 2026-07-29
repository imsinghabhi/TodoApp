import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { TodoList, TodoItem } from '../types/todo.types';

export const storageService = {
  // Save Lists for User
  saveTodoLists: async (userId: string, lists: TodoList[]): Promise<void> => {
    try {
      const key = `${STORAGE_KEYS.TODO_LISTS_PREFIX}${userId}`;
      await AsyncStorage.setItem(key, JSON.stringify(lists));
    } catch (error) {
      console.error('Error saving todo lists to AsyncStorage:', error);
    }
  },

  // Load Lists for User
  getTodoLists: async (userId: string): Promise<TodoList[]> => {
    try {
      const key = `${STORAGE_KEYS.TODO_LISTS_PREFIX}${userId}`;
      const data = await AsyncStorage.getItem(key);
      if (data) {
        return JSON.parse(data);
      }
      // Initial Seed Data for new users
      const initialLists: TodoList[] = [
        {
          id: 'list-seed-1',
          userId,
          title: 'Daily Goals 🎯',
          description: 'Personal habits and tasks',
          color: '#DD2A7B',
          icon: 'target',
          isFavorite: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'list-seed-2',
          userId,
          title: 'Work Project 💻',
          description: 'App development milestones',
          color: '#0095F6',
          icon: 'briefcase',
          isFavorite: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      await storageService.saveTodoLists(userId, initialLists);
      return initialLists;
    } catch (error) {
      console.error('Error getting todo lists from AsyncStorage:', error);
      return [];
    }
  },

  // Save Items for User
  saveTodoItems: async (userId: string, items: TodoItem[]): Promise<void> => {
    try {
      const key = `${STORAGE_KEYS.TODO_ITEMS_PREFIX}${userId}`;
      await AsyncStorage.setItem(key, JSON.stringify(items));
    } catch (error) {
      console.error('Error saving todo items to AsyncStorage:', error);
    }
  },

  // Load Items for User
  getTodoItems: async (userId: string): Promise<TodoItem[]> => {
    try {
      const key = `${STORAGE_KEYS.TODO_ITEMS_PREFIX}${userId}`;
      const data = await AsyncStorage.getItem(key);
      if (data) {
        return JSON.parse(data);
      }
      // Initial Seed Items for new users
      const initialItems: TodoItem[] = [
        {
          id: 'item-seed-1',
          listId: 'list-seed-1',
          userId,
          title: 'Design Instagram UI layout',
          isCompleted: true,
          priority: 'high',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'item-seed-2',
          listId: 'list-seed-1',
          userId,
          title: 'Connect Firebase Auth',
          isCompleted: true,
          priority: 'high',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'item-seed-3',
          listId: 'list-seed-1',
          userId,
          title: 'Complete daily code review',
          isCompleted: false,
          priority: 'medium',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'item-seed-4',
          listId: 'list-seed-2',
          userId,
          title: 'Implement AsyncStorage local sync',
          isCompleted: false,
          priority: 'high',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      await storageService.saveTodoItems(userId, initialItems);
      return initialItems;
    } catch (error) {
      console.error('Error getting todo items from AsyncStorage:', error);
      return [];
    }
  },

  // Clear all local data for user
  clearUserData: async (userId: string): Promise<void> => {
    try {
      const listKey = `${STORAGE_KEYS.TODO_LISTS_PREFIX}${userId}`;
      const itemKey = `${STORAGE_KEYS.TODO_ITEMS_PREFIX}${userId}`;
      await AsyncStorage.removeItem(listKey);
      await AsyncStorage.removeItem(itemKey);
    } catch (error) {
      console.error('Error clearing user data:', error);
    }
  },
};
