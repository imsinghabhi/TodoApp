import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { IGInput } from '../common/IGInput';
import { GradientButton } from '../common/GradientButton';
import { Icon } from '../common/Icon';
import { TodoItem, PriorityLevel } from '../../types/todo.types';

interface AddItemModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (title: string, priority: PriorityLevel) => Promise<void>;
  editItem?: TodoItem | null;
}

export const AddItemModal: React.FC<AddItemModalProps> = ({
  visible,
  onClose,
  onSubmit,
  editItem,
}) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<PriorityLevel>('medium');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editItem) {
      setTitle(editItem.title);
      setPriority(editItem.priority);
    } else {
      setTitle('');
      setPriority('medium');
    }
    setError(null);
  }, [editItem, visible]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError('Please enter a task title');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await onSubmit(title.trim(), priority);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  const priorityOptions: { key: PriorityLevel; label: string; color: string }[] = [
    { key: 'low', label: 'Low', color: COLORS.success },
    { key: 'medium', label: 'Medium', color: COLORS.warning },
    { key: 'high', label: 'High', color: COLORS.danger },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>
              {editItem ? 'Edit Task' : 'Add New Task'}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Icon name="x" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          <IGInput
            label="Task Description"
            placeholder="What needs to be done?"
            value={title}
            onChangeText={(txt) => {
              setTitle(txt);
              if (error) setError(null);
            }}
            error={error}
          />

          <Text style={styles.sectionLabel}>Priority Level</Text>
          <View style={styles.priorityRow}>
            {priorityOptions.map((opt) => (
              <TouchableOpacity
                key={opt.key}
                onPress={() => setPriority(opt.key)}
                style={[
                  styles.priorityBtn,
                  priority === opt.key && {
                    borderColor: opt.color,
                    backgroundColor: opt.color + '15',
                  },
                ]}>
                <View
                  style={[
                    styles.priorityDot,
                    { backgroundColor: opt.color },
                  ]}
                />
                <Text
                  style={[
                    styles.priorityText,
                    priority === opt.key && { color: opt.color, ...FONTS.bold },
                  ]}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <GradientButton
            title={editItem ? 'Update Task' : 'Add Task'}
            onPress={handleSubmit}
            loading={loading}
            style={styles.submitBtn}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.modalOverlay,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    padding: SPACING.xl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  headerTitle: {
    fontSize: 18,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  closeBtn: {
    padding: 4,
  },
  sectionLabel: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.textPrimary,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  priorityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  priorityBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    marginHorizontal: 4,
    backgroundColor: COLORS.surface,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  priorityText: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.textSecondary,
  },
  submitBtn: {
    marginTop: SPACING.xs,
  },
});
