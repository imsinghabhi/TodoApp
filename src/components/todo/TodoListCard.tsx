import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, FONTS, RADIUS, SPACING, SHADOWS } from '../../constants/theme';
import { Icon, IconName } from '../common/Icon';
import { TodoList, TodoItem } from '../../types/todo.types';

interface TodoListCardProps {
  list: TodoList;
  items: TodoItem[];
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFavorite: () => void;
}

export const TodoListCard: React.FC<TodoListCardProps> = ({
  list,
  items,
  onPress,
  onEdit,
  onDelete,
  onToggleFavorite,
}) => {
  const listItems = items.filter((i) => i.listId === list.id);
  const totalTasks = listItems.length;
  const completedTasks = listItems.filter((i) => i.isCompleted).length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.cardContainer}>
      {/* Top Header Row of Card */}
      <View style={styles.cardHeader}>
        <View style={styles.titleGroup}>
          <LinearGradient
            colors={[list.color, list.color + 'CC']}
            style={styles.iconRing}>
            <Icon name={(list.icon as IconName) || 'list'} size={18} color="#FFF" />
          </LinearGradient>
          <View style={styles.textColumn}>
            <Text style={styles.titleText} numberOfLines={1}>
              {list.title}
            </Text>
            {list.description ? (
              <Text style={styles.descText} numberOfLines={1}>
                {list.description}
              </Text>
            ) : null}
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={onToggleFavorite} style={styles.iconBtn}>
            <Icon
              name="star"
              size={18}
              color={list.isFavorite ? COLORS.warning : COLORS.textMuted}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={onEdit} style={styles.iconBtn}>
            <Icon name="edit" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete} style={styles.iconBtn}>
            <Icon name="trash" size={18} color={COLORS.danger} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Progress Info & Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTextRow}>
          <Text style={styles.taskCountText}>
            {completedTasks}/{totalTasks} Tasks
          </Text>
          <Text style={styles.percentText}>{Math.round(progress)}%</Text>
        </View>
        <View style={styles.progressBarTrack}>
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${progress}%`,
                backgroundColor: list.color || COLORS.igPink,
              },
            ]}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.subtle,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.sm,
  },
  iconRing: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  textColumn: {
    flex: 1,
  },
  titleText: {
    fontSize: 16,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  descText: {
    fontSize: 12,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    padding: 6,
    marginLeft: 2,
  },
  progressContainer: {
    marginTop: SPACING.xs,
  },
  progressTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  taskCountText: {
    fontSize: 12,
    ...FONTS.medium,
    color: COLORS.textSecondary,
  },
  percentText: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  progressBarTrack: {
    height: 6,
    backgroundColor: COLORS.surface,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
});
