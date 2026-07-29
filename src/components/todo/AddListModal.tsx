import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { IGInput } from '../common/IGInput';
import { GradientButton } from '../common/GradientButton';
import { Icon, IconName } from '../common/Icon';
import { TodoList } from '../../types/todo.types';

interface AddListModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (title: string, description?: string, color?: string, icon?: string) => Promise<void>;
  editList?: TodoList | null;
}

const AVAILABLE_ICONS: IconName[] = [
  'target',
  'briefcase',
  'book',
  'shopping-bag',
  'heart',
  'star',
  'sparkles',
  'list',
];

export const AddListModal: React.FC<AddListModalProps> = ({
  visible,
  onClose,
  onSubmit,
  editList,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState(COLORS.presetColors[0]);
  const [icon, setIcon] = useState<IconName>('list');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editList) {
      setTitle(editList.title);
      setDescription(editList.description || '');
      setColor(editList.color);
      setIcon((editList.icon as IconName) || 'list');
    } else {
      setTitle('');
      setDescription('');
      setColor(COLORS.presetColors[0]);
      setIcon('target');
    }
    setError(null);
  }, [editList, visible]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError('Please enter a list title');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await onSubmit(title.trim(), description.trim(), color, icon);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save list');
    } finally {
      setLoading(false);
    }
  };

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
              {editList ? 'Edit Todo List' : 'Create New List'}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Icon name="x" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formContent} showsVerticalScrollIndicator={false}>
            <IGInput
              label="List Title"
              placeholder="e.g. Shopping List, Fitness Goals..."
              value={title}
              onChangeText={(txt) => {
                setTitle(txt);
                if (error) setError(null);
              }}
              error={error}
            />

            <IGInput
              label="Description (Optional)"
              placeholder="Brief details about this list"
              value={description}
              onChangeText={setDescription}
            />

            {/* Color Selector */}
            <Text style={styles.sectionLabel}>Theme Accent Color</Text>
            <View style={styles.colorRow}>
              {COLORS.presetColors.map((c) => (
                <TouchableOpacity
                  key={c}
                  onPress={() => setColor(c)}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: c },
                    color === c && styles.selectedColorCircle,
                  ]}>
                  {color === c ? (
                    <Icon name="check" size={14} color="#FFF" />
                  ) : null}
                </TouchableOpacity>
              ))}
            </View>

            {/* Icon Selector */}
            <Text style={styles.sectionLabel}>List Icon</Text>
            <View style={styles.iconGrid}>
              {AVAILABLE_ICONS.map((ic) => (
                <TouchableOpacity
                  key={ic}
                  onPress={() => setIcon(ic)}
                  style={[
                    styles.iconBox,
                    icon === ic && { borderColor: color, backgroundColor: color + '15' },
                  ]}>
                  <Icon
                    name={ic}
                    size={20}
                    color={icon === ic ? color : COLORS.textSecondary}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <GradientButton
            title={editList ? 'Save Changes' : 'Create List'}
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
    maxHeight: '85%',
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
  formContent: {
    marginBottom: SPACING.lg,
  },
  sectionLabel: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.textPrimary,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.sm,
  },
  colorCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedColorCircle: {
    borderWidth: 2,
    borderColor: COLORS.textPrimary,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: COLORS.surface,
  },
  submitBtn: {
    marginTop: SPACING.xs,
  },
});
