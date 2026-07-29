import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { Icon, IconName } from '../common/Icon';
import { TodoStats } from '../../types/todo.types';

interface IGStatsBarProps {
  stats: TodoStats;
  activeFilter: 'all' | 'pending' | 'completed';
  onSelectFilter: (filter: 'all' | 'pending' | 'completed') => void;
}

export const IGStatsBar: React.FC<IGStatsBarProps> = ({
  stats,
  activeFilter,
  onSelectFilter,
}) => {
  const statItems = [
    {
      id: 'all',
      label: 'All Lists',
      value: stats.totalLists,
      icon: 'list' as IconName,
      filterKey: 'all' as const,
    },
    {
      id: 'completed',
      label: 'Done Tasks',
      value: stats.completedTasks,
      icon: 'check-circle' as IconName,
      filterKey: 'completed' as const,
    },
    {
      id: 'pending',
      label: 'Pending',
      value: stats.pendingTasks,
      icon: 'sparkles' as IconName,
      filterKey: 'pending' as const,
    },
    {
      id: 'rate',
      label: `${stats.completionRate}% Done`,
      value: `${stats.completionRate}%`,
      icon: 'target' as IconName,
      filterKey: 'all' as const,
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {statItems.map((item) => {
          const isActive = activeFilter === item.filterKey;
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => onSelectFilter(item.filterKey)}
              style={styles.storyItem}>
              <LinearGradient
                colors={
                  isActive
                    ? (COLORS.primaryGradient as unknown as string[])
                    : [COLORS.border, COLORS.borderLight]
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientRing}>
                <View style={styles.innerCircle}>
                  <Icon
                    name={item.icon}
                    size={20}
                    color={isActive ? COLORS.igPink : COLORS.textPrimary}
                  />
                  <Text style={styles.valueText}>{item.value}</Text>
                </View>
              </LinearGradient>
              <Text style={[styles.labelText, isActive && styles.activeLabel]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.borderLight,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
  },
  storyItem: {
    alignItems: 'center',
    marginRight: SPACING.lg,
    width: 68,
  },
  gradientRing: {
    width: 62,
    height: 62,
    borderRadius: 31,
    padding: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: '100%',
    height: '100%',
    borderRadius: 29,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  valueText: {
    fontSize: 10,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    marginTop: 1,
  },
  labelText: {
    fontSize: 11,
    ...FONTS.medium,
    color: COLORS.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  activeLabel: {
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
});
