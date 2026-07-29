import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LinearGradient from 'react-native-linear-gradient';
import { RootStackParamList } from '../../navigation/types';
import { COLORS, FONTS, RADIUS, SPACING, SHADOWS } from '../../constants/theme';
import { IGHeader } from '../../components/instagram/IGHeader';
import { TodoItemRow } from '../../components/todo/TodoItemRow';
import { AddItemModal } from '../../components/todo/AddItemModal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { Icon } from '../../components/common/Icon';
import { useTodos } from '../../context/TodoContext';
import { TodoItem, PriorityLevel } from '../../types/todo.types';

type Props = NativeStackScreenProps<RootStackParamList, 'TodoDetails'>;

export const TodoDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { listId, listTitle, listColor } = route.params;
  const {
    items,
    createItem,
    updateItem,
    toggleItemCompletion,
    deleteItem,
    clearCompletedItems,
  } = useTodos();

  const [filterTab, setFilterTab] = useState<'all' | 'active' | 'completed'>('all');
  const [quickTitle, setQuickTitle] = useState('');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TodoItem | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);
  const [showClearCompletedDialog, setShowClearCompletedDialog] = useState(false);

  const listItems = items.filter((i) => i.listId === listId);
  const totalCount = listItems.length;
  const completedCount = listItems.filter((i) => i.isCompleted).length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredItems = listItems.filter((i) => {
    if (filterTab === 'active') return !i.isCompleted;
    if (filterTab === 'completed') return i.isCompleted;
    return true;
  });

  const handleQuickAdd = async () => {
    if (!quickTitle.trim()) return;
    await createItem(listId, quickTitle.trim(), 'medium');
    setQuickTitle('');
  };

  const handleSaveItem = async (title: string, priority: PriorityLevel) => {
    if (editingItem) {
      await updateItem(editingItem.id, { title, priority });
    } else {
      await createItem(listId, title, priority);
    }
    setEditingItem(null);
  };

  const confirmDeleteItem = async () => {
    if (deletingItemId) {
      await deleteItem(deletingItemId);
      setDeletingItemId(null);
    }
  };

  const confirmClearCompleted = async () => {
    await clearCompletedItems(listId);
    setShowClearCompletedDialog(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Instagram Header with Back Button */}
      <IGHeader
        title={listTitle}
        showBack
        onBackPress={() => navigation.goBack()}
        rightAction={
          completedCount > 0 ? (
            <TouchableOpacity
              onPress={() => setShowClearCompletedDialog(true)}
              style={styles.headerBtn}>
              <Icon name="trash" size={18} color={COLORS.danger} />
            </TouchableOpacity>
          ) : null
        }
      />

      {/* Hero Banner with Progress Bar */}
      <View style={styles.heroBanner}>
        <LinearGradient
          colors={[listColor || COLORS.igPink, listColor ? listColor + 'DD' : COLORS.igOrange]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroGradient}>
          <View style={styles.heroContent}>
            <View>
              <Text style={styles.heroTitle}>{listTitle}</Text>
              <Text style={styles.heroSub}>
                {completedCount} of {totalCount} completed
              </Text>
            </View>
            <View style={styles.percentBadge}>
              <Text style={styles.percentBadgeText}>{progress}%</Text>
            </View>
          </View>

          <View style={styles.track}>
            <View style={[styles.fill, { width: `${progress}%` }]} />
          </View>
        </LinearGradient>
      </View>

      {/* Quick Add Bar */}
      <View style={styles.quickAddRow}>
        <TextInput
          placeholder="Add a new task..."
          placeholderTextColor={COLORS.textMuted}
          value={quickTitle}
          onChangeText={setQuickTitle}
          onSubmitEditing={handleQuickAdd}
          style={styles.quickInput}
        />
        <TouchableOpacity
          onPress={handleQuickAdd}
          disabled={!quickTitle.trim()}
          style={[styles.addBtn, !quickTitle.trim() && styles.addBtnDisabled]}>
          <Icon name="plus" size={20} color={COLORS.textWhite} />
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabBar}>
        {(['all', 'active', 'completed'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setFilterTab(tab)}
            style={[styles.tabItem, filterTab === tab && styles.activeTabItem]}>
            <Text
              style={[
                styles.tabText,
                filterTab === tab && styles.activeTabText,
              ]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Task List */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TodoItemRow
            item={item}
            onToggle={() => toggleItemCompletion(item.id)}
            onEdit={() => {
              setEditingItem(item);
              setIsAddModalOpen(true);
            }}
            onDelete={() => setDeletingItemId(item.id)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="check-circle"
            title="No Tasks Here"
            description={
              filterTab === 'completed'
                ? 'No completed tasks yet. Keep going!'
                : 'Your task list is empty. Add a new task above!'
            }
            actionTitle="Add New Task"
            onAction={() => {
              setEditingItem(null);
              setIsAddModalOpen(true);
            }}
          />
        }
      />

      {/* Add / Edit Task Modal */}
      <AddItemModal
        visible={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSaveItem}
        editItem={editingItem}
      />

      {/* Single Item Delete Dialog */}
      <ConfirmDialog
        visible={Boolean(deletingItemId)}
        title="Delete Task?"
        message="Are you sure you want to remove this task?"
        confirmText="Delete"
        onConfirm={confirmDeleteItem}
        onCancel={() => setDeletingItemId(null)}
      />

      {/* Clear Completed Dialog */}
      <ConfirmDialog
        visible={showClearCompletedDialog}
        title="Clear Completed Tasks?"
        message={`This will permanently remove ${completedCount} finished tasks from "${listTitle}".`}
        confirmText="Clear Completed"
        onConfirm={confirmClearCompleted}
        onCancel={() => setShowClearCompletedDialog(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBtn: {
    padding: SPACING.xs,
  },
  heroBanner: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  heroGradient: {
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.medium,
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  heroTitle: {
    fontSize: 20,
    ...FONTS.bold,
    color: COLORS.textWhite,
  },
  heroSub: {
    fontSize: 12,
    ...FONTS.medium,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  percentBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.xl,
  },
  percentBadgeText: {
    color: COLORS.textWhite,
    fontSize: 14,
    ...FONTS.bold,
  },
  track: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: COLORS.textWhite,
    borderRadius: 3,
  },
  quickAddRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  quickInput: {
    flex: 1,
    height: 44,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    fontSize: 14,
    ...FONTS.regular,
    color: COLORS.textPrimary,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.igBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.sm,
  },
  addBtnDisabled: {
    opacity: 0.4,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.borderLight,
  },
  tabItem: {
    paddingVertical: SPACING.sm,
    marginRight: SPACING.xl,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabItem: {
    borderBottomColor: COLORS.textPrimary,
  },
  tabText: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.textMuted,
  },
  activeTabText: {
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  listContent: {
    padding: SPACING.lg,
  },
});
