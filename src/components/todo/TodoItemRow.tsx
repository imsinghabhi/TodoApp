import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { Icon } from '../common/Icon';
import { TodoItem } from '../../types/todo.types';

interface TodoItemRowProps {
  item: TodoItem;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const TodoItemRow: React.FC<TodoItemRowProps> = ({
  item,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return { label: 'High', color: COLORS.danger, bg: '#FEE2E2' };
      case 'medium':
        return { label: 'Med', color: COLORS.warning, bg: '#FEF3C7' };
      case 'low':
      default:
        return { label: 'Low', color: COLORS.success, bg: '#D1FAE5' };
    }
  };

  const priorityMeta = getPriorityBadge(item.priority);

  return (
    <View style={[styles.rowContainer, item.isCompleted && styles.completedRow]}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onToggle}
        style={styles.checkboxTouch}>
        {item.isCompleted ? (
          <LinearGradient
            colors={COLORS.primaryGradient as unknown as string[]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.checkboxChecked}>
            <Icon name="check" size={14} color={COLORS.textWhite} />
          </LinearGradient>
        ) : (
          <View style={styles.checkboxUnchecked} />
        )}
      </TouchableOpacity>

      <View style={styles.titleColumn}>
        <Text
          style={[styles.titleText, item.isCompleted && styles.completedTitleText]}
          numberOfLines={2}>
          {item.title}
        </Text>
      </View>

      <View style={[styles.badge, { backgroundColor: priorityMeta.bg }]}>
        <Text style={[styles.badgeText, { color: priorityMeta.color }]}>
          {priorityMeta.label}
        </Text>
      </View>

      <TouchableOpacity onPress={onEdit} style={styles.actionBtn}>
        <Icon name="edit" size={16} color={COLORS.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity onPress={onDelete} style={styles.actionBtn}>
        <Icon name="trash" size={16} color={COLORS.danger} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  completedRow: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderLight,
    opacity: 0.8,
  },
  checkboxTouch: {
    padding: 4,
    marginRight: SPACING.sm,
  },
  checkboxUnchecked: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  checkboxChecked: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleColumn: {
    flex: 1,
    marginRight: SPACING.xs,
  },
  titleText: {
    fontSize: 14,
    ...FONTS.medium,
    color: COLORS.textPrimary,
  },
  completedTitleText: {
    textDecorationLine: 'line-through',
    color: COLORS.textMuted,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    marginRight: SPACING.xs,
  },
  badgeText: {
    fontSize: 10,
    ...FONTS.bold,
  },
  actionBtn: {
    padding: 6,
    marginLeft: 2,
  },
});
