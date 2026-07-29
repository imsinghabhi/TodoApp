import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../../navigation/types';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { IGHeader } from '../../components/instagram/IGHeader';
import { IGStatsBar } from '../../components/instagram/IGStatsBar';
import { TodoListCard } from '../../components/todo/TodoListCard';
import { AddListModal } from '../../components/todo/AddListModal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { LoadingOverlay } from '../../components/common/LoadingOverlay';
import { Icon } from '../../components/common/Icon';
import { useTodos } from '../../context/TodoContext';
import { TodoList } from '../../types/todo.types';

type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'HomeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const {
    lists,
    items,
    isLoading,
    stats,
    createList,
    updateList,
    deleteList,
    toggleFavoriteList,
  } = useTodos();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingList, setEditingList] = useState<TodoList | null>(null);
  const [deletingListId, setDeletingListId] = useState<string | null>(null);
  const [deletingListTitle, setDeletingListTitle] = useState('');

  // Filtered lists
  const filteredLists = lists.filter((l) => {
    const matchesSearch =
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.description && l.description.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (activeFilter === 'completed') {
      const listItems = items.filter((i) => i.listId === l.id);
      return listItems.length > 0 && listItems.every((i) => i.isCompleted);
    }

    if (activeFilter === 'pending') {
      const listItems = items.filter((i) => i.listId === l.id);
      return listItems.some((i) => !i.isCompleted);
    }

    return true;
  });

  const handleCreateOrUpdateList = async (
    title: string,
    description?: string,
    color?: string,
    icon?: string
  ) => {
    if (editingList) {
      await updateList(editingList.id, { title, description, color, icon });
    } else {
      await createList(title, description, color, icon);
    }
    setEditingList(null);
  };

  const confirmDelete = async () => {
    if (deletingListId) {
      await deleteList(deletingListId);
      setDeletingListId(null);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Instagram Header with Plus & Search action */}
      <IGHeader
        title="TaskFlow"
        rightAction={
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => setShowSearch(!showSearch)}
              style={styles.headerIconBtn}>
              <Icon name="search" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setEditingList(null);
                setIsAddModalOpen(true);
              }}
              style={styles.headerIconBtn}>
              <Icon name="plus" size={24} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        }
      />

      {/* Search Input Bar (Togglable) */}
      {showSearch && (
        <View style={styles.searchContainer}>
          <View style={styles.searchInputBox}>
            <Icon name="search" size={16} color={COLORS.textMuted} />
            <TextInput
              placeholder="Search lists..."
              placeholderTextColor={COLORS.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchInput}
              autoFocus
            />
            {searchQuery ? (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Icon name="x" size={16} color={COLORS.textMuted} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      )}

      {/* Story-style Stat Circles */}
      <IGStatsBar
        stats={stats}
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
      />

      {/* Todo Lists FlatList */}
      {isLoading ? (
        <LoadingOverlay message="Loading your lists..." />
      ) : (
        <FlatList
          data={filteredLists}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TodoListCard
              list={item}
              items={items}
              onPress={() =>
                navigation.navigate('TodoDetails', {
                  listId: item.id,
                  listTitle: item.title,
                  listColor: item.color,
                })
              }
              onEdit={() => {
                setEditingList(item);
                setIsAddModalOpen(true);
              }}
              onDelete={() => {
                setDeletingListId(item.id);
                setDeletingListTitle(item.title);
              }}
              onToggleFavorite={() => toggleFavoriteList(item.id)}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="sparkles"
              title="No Lists Found"
              description={
                searchQuery
                  ? `No list matches "${searchQuery}"`
                  : 'Organize your tasks by creating your first Instagram-styled Todo List.'
              }
              actionTitle="Create List"
              onAction={() => {
                setEditingList(null);
                setIsAddModalOpen(true);
              }}
            />
          }
        />
      )}

      {/* Add / Edit List Modal */}
      <AddListModal
        visible={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingList(null);
        }}
        onSubmit={handleCreateOrUpdateList}
        editList={editingList}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        visible={Boolean(deletingListId)}
        title="Delete Todo List?"
        message={`Are you sure you want to delete "${deletingListTitle}" and all its tasks? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingListId(null)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconBtn: {
    padding: SPACING.xs,
    marginLeft: SPACING.sm,
  },
  searchContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.background,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.borderLight,
  },
  searchInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    height: 38,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    ...FONTS.regular,
    color: COLORS.textPrimary,
    marginLeft: SPACING.xs,
    paddingVertical: 0,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: 80,
  },
});
