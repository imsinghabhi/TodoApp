import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, FONTS, RADIUS, SPACING, SHADOWS } from '../../constants/theme';
import { IGHeader } from '../../components/instagram/IGHeader';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { Icon } from '../../components/common/Icon';
import { useAuth } from '../../context/AuthContext';
import { useTodos } from '../../context/TodoContext';

export const ProfileScreen: React.FC = () => {
  const { user, logOut } = useAuth();
  const { stats, clearUserData, reloadUserData } = useTodos();

  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogoutConfirm = async () => {
    setLoading(true);
    try {
      await logOut();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoading(false);
      setShowLogoutDialog(false);
    }
  };

  const handleResetConfirm = async () => {
    setLoading(true);
    try {
      await clearUserData();
    } catch (error) {
      console.error('Reset error:', error);
    } finally {
      setLoading(false);
      setShowResetDialog(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <IGHeader title="Profile & Settings" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Instagram Profile Header Row */}
        <View style={styles.profileHeader}>
          <LinearGradient
            colors={COLORS.primaryGradient as unknown as string[]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarRing}>
            <View style={styles.avatarInner}>
              <Text style={styles.avatarInitial}>
                {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
              </Text>
            </View>
          </LinearGradient>

          <View style={styles.userInfoCol}>
            <Text style={styles.userNameText}>
              {user?.displayName || 'Todo User'}
            </Text>
            <Text style={styles.userEmailText}>{user?.email || 'No email'}</Text>
            <View style={styles.badgeRow}>
              <View style={styles.verifBadge}>
                <Icon name="check" size={10} color="#FFF" />
              </View>
              <Text style={styles.verifText}>Verified Firebase Session</Text>
            </View>
          </View>
        </View>

        {/* Instagram Stat Bar Counts */}
        <View style={styles.statsCard}>
          <View style={styles.statColumn}>
            <Text style={styles.statNumber}>{stats.totalLists}</Text>
            <Text style={styles.statLabel}>Lists</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statColumn}>
            <Text style={styles.statNumber}>{stats.completedTasks}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statColumn}>
            <Text style={styles.statNumber}>{stats.completionRate}%</Text>
            <Text style={styles.statLabel}>Success Rate</Text>
          </View>
        </View>

        {/* Settings Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>ACCOUNT & STORAGE</Text>

          <View style={styles.cardBox}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: COLORS.igBlue + '15' }]}>
                  <Icon name="user" size={18} color={COLORS.igBlue} />
                </View>
                <View>
                  <Text style={styles.settingTitle}>User Identifier</Text>
                  <Text style={styles.settingSub}>{user?.uid.substring(0, 16)}...</Text>
                </View>
              </View>
            </View>

            <View style={styles.lineDivider} />

            <TouchableOpacity
              onPress={() => setShowResetDialog(true)}
              style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: COLORS.warning + '15' }]}>
                  <Icon name="trash" size={18} color={COLORS.warning} />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Clear Local AsyncStorage</Text>
                  <Text style={styles.settingSub}>Reset local lists and tasks</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>

            <View style={styles.lineDivider} />

            <TouchableOpacity
              onPress={reloadUserData}
              style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: COLORS.success + '15' }]}>
                  <Icon name="sparkles" size={18} color={COLORS.success} />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Sync Local Storage</Text>
                  <Text style={styles.settingSub}>Refresh state from AsyncStorage</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Section */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setShowLogoutDialog(true)}
          style={styles.logoutCard}>
          <Icon name="logout" size={20} color={COLORS.danger} />
          <Text style={styles.logoutText}>Log Out of TodoGram</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>TodoGram App v1.0.0 (RN CLI)</Text>
      </ScrollView>

      {/* Logout Dialog */}
      <ConfirmDialog
        visible={showLogoutDialog}
        title="Log Out?"
        message="Are you sure you want to log out of your TodoGram account?"
        confirmText="Log Out"
        destructive
        loading={loading}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutDialog(false)}
      />

      {/* Reset Data Dialog */}
      <ConfirmDialog
        visible={showResetDialog}
        title="Reset Local Data?"
        message="This will clear all your stored todo lists and tasks from local AsyncStorage."
        confirmText="Reset All Data"
        destructive
        loading={loading}
        onConfirm={handleResetConfirm}
        onCancel={() => setShowResetDialog(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  avatarRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInner: {
    width: '100%',
    height: '100%',
    borderRadius: 35,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 28,
    ...FONTS.bold,
    color: COLORS.igPink,
  },
  userInfoCol: {
    marginLeft: SPACING.lg,
    flex: 1,
  },
  userNameText: {
    fontSize: 20,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  userEmailText: {
    fontSize: 13,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  verifBadge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.igBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  verifText: {
    fontSize: 11,
    ...FONTS.medium,
    color: COLORS.igBlue,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.xl,
    ...SHADOWS.subtle,
  },
  statColumn: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.border,
    height: '70%',
    alignSelf: 'center',
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.textMuted,
    letterSpacing: 0.8,
    marginBottom: SPACING.sm,
    marginLeft: 4,
  },
  cardBox: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  settingTitle: {
    fontSize: 14,
    ...FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  settingSub: {
    fontSize: 12,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  lineDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.borderLight,
    marginLeft: 56,
  },
  logoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEE2E2',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.lg,
    marginTop: SPACING.sm,
  },
  logoutText: {
    fontSize: 15,
    ...FONTS.bold,
    color: COLORS.danger,
    marginLeft: SPACING.sm,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    ...FONTS.regular,
    color: COLORS.textMuted,
    marginTop: SPACING.xl,
  },
});
