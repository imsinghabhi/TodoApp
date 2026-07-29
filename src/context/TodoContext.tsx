import React, { createContext, useState, useEffect, useContext, ReactNode, useMemo } from 'react';
import { TodoList, TodoItem, TodoStats, PriorityLevel } from '../types/todo.types';
import { storageService } from '../services/storageService';
import { useAuth } from './AuthContext';

interface TodoContextType {
  lists: TodoList[];
  items: TodoItem[];
  isLoading: boolean;
  stats: TodoStats;
  // List operations
  createList: (title: string, description?: string, color?: string, icon?: string) => Promise<TodoList>;
  updateList: (id: string, updates: Partial<Omit<TodoList, 'id' | 'userId'>>) => Promise<void>;
  deleteList: (id: string) => Promise<void>;
  toggleFavoriteList: (id: string) => Promise<void>;
  // Item operations
  createItem: (listId: string, title: string, priority?: PriorityLevel, dueDate?: string) => Promise<TodoItem>;
  updateItem: (id: string, updates: Partial<Omit<TodoItem, 'id' | 'userId'>>) => Promise<void>;
  toggleItemCompletion: (id: string) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  clearCompletedItems: (listId: string) => Promise<void>;
  // Reset
  clearUserData: () => Promise<void>;
  reloadUserData: () => Promise<void>;
}

const TodoContext = createContext<TodoContextType>({} as TodoContextType);

export const TodoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [lists, setLists] = useState<TodoList[]>([]);
  const [items, setItems] = useState<TodoItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load data whenever user changes
  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      if (!user) {
        setLists([]);
        setItems([]);
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      try {
        const loadedLists = await storageService.getTodoLists(user.uid);
        const loadedItems = await storageService.getTodoItems(user.uid);
        if (isMounted) {
          setLists(loadedLists);
          setItems(loadedItems);
        }
      } catch (error) {
        console.error('Error loading todo context data:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadData();
    return () => {
      isMounted = false;
    };
  }, [user?.uid]);

  // Helper to persist list changes
  const saveLists = async (newLists: TodoList[]) => {
    setLists(newLists);
    if (user?.uid) {
      await storageService.saveTodoLists(user.uid, newLists);
    }
  };

  // Helper to persist item changes
  const saveItems = async (newItems: TodoItem[]) => {
    setItems(newItems);
    if (user?.uid) {
      await storageService.saveTodoItems(user.uid, newItems);
    }
  };

  // List CRUD
  const createList = async (
    title: string,
    description?: string,
    color = '#DD2A7B',
    icon = 'list'
  ): Promise<TodoList> => {
    if (!user) throw new Error('User not logged in');
    const newList: TodoList = {
      id: `list_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      userId: user.uid,
      title: title.trim(),
      description: description?.trim(),
      color,
      icon,
      isFavorite: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updatedLists = [newList, ...lists];
    await saveLists(updatedLists);
    return newList;
  };

  const updateList = async (id: string, updates: Partial<Omit<TodoList, 'id' | 'userId'>>) => {
    const updatedLists = lists.map((l) =>
      l.id === id ? { ...l, ...updates, updatedAt: new Date().toISOString() } : l
    );
    await saveLists(updatedLists);
  };

  const deleteList = async (id: string) => {
    const updatedLists = lists.filter((l) => l.id !== id);
    const updatedItems = items.filter((i) => i.listId !== id);
    await saveLists(updatedLists);
    await saveItems(updatedItems);
  };

  const toggleFavoriteList = async (id: string) => {
    const updatedLists = lists.map((l) =>
      l.id === id ? { ...l, isFavorite: !l.isFavorite, updatedAt: new Date().toISOString() } : l
    );
    await saveLists(updatedLists);
  };

  // Item CRUD
  const createItem = async (
    listId: string,
    title: string,
    priority: PriorityLevel = 'medium',
    dueDate?: string
  ): Promise<TodoItem> => {
    if (!user) throw new Error('User not logged in');
    const newItem: TodoItem = {
      id: `item_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      listId,
      userId: user.uid,
      title: title.trim(),
      isCompleted: false,
      priority,
      dueDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updatedItems = [newItem, ...items];
    await saveItems(updatedItems);
    return newItem;
  };

  const updateItem = async (id: string, updates: Partial<Omit<TodoItem, 'id' | 'userId'>>) => {
    const updatedItems = items.map((i) =>
      i.id === id ? { ...i, ...updates, updatedAt: new Date().toISOString() } : i
    );
    await saveItems(updatedItems);
  };

  const toggleItemCompletion = async (id: string) => {
    const updatedItems = items.map((i) =>
      i.id === id
        ? { ...i, isCompleted: !i.isCompleted, updatedAt: new Date().toISOString() }
        : i
    );
    await saveItems(updatedItems);
  };

  const deleteItem = async (id: string) => {
    const updatedItems = items.filter((i) => i.id !== id);
    await saveItems(updatedItems);
  };

  const clearCompletedItems = async (listId: string) => {
    const updatedItems = items.filter((i) => !(i.listId === listId && i.isCompleted));
    await saveItems(updatedItems);
  };

  const clearUserData = async () => {
    if (!user?.uid) return;
    await storageService.clearUserData(user.uid);
    setLists([]);
    setItems([]);
  };

  const reloadUserData = async () => {
    if (!user?.uid) return;
    setIsLoading(true);
    const loadedLists = await storageService.getTodoLists(user.uid);
    const loadedItems = await storageService.getTodoItems(user.uid);
    setLists(loadedLists);
    setItems(loadedItems);
    setIsLoading(false);
  };

  // Stats calculation
  const stats: TodoStats = useMemo(() => {
    const totalLists = lists.length;
    const totalTasks = items.length;
    const completedTasks = items.filter((i) => i.isCompleted).length;
    const pendingTasks = totalTasks - completedTasks;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return {
      totalLists,
      totalTasks,
      completedTasks,
      pendingTasks,
      completionRate,
    };
  }, [lists, items]);

  return (
    <TodoContext.Provider
      value={{
        lists,
        items,
        isLoading,
        stats,
        createList,
        updateList,
        deleteList,
        toggleFavoriteList,
        createItem,
        updateItem,
        toggleItemCompletion,
        deleteItem,
        clearCompletedItems,
        clearUserData,
        reloadUserData,
      }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => useContext(TodoContext);
