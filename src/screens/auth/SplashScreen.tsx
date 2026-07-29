import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { Icon } from '../../components/common/Icon';

export const SplashScreen: React.FC = () => {
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacityAnim, scaleAnim]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}>
        <LinearGradient
          colors={COLORS.instagramButtonGradient as unknown as string[]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.logoBadge}>
          <Icon name="check-circle" size={48} color={COLORS.textWhite} />
        </LinearGradient>

        <Text style={styles.title}>TaskFlow</Text>
        <Text style={styles.subtitle}>Organize your day, Instagram style</Text>

        <ActivityIndicator
          size="small"
          color={COLORS.igPink}
          style={styles.loader}
        />
      </Animated.View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>from</Text>
        <Text style={styles.brandFooter}>REACT NATIVE & FIREBASE</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoBadge: {
    width: 96,
    height: 96,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.igPink,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    fontSize: 32,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    marginTop: SPACING.xl,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    ...FONTS.medium,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  loader: {
    marginTop: SPACING.xxl,
  },
  footer: {
    position: 'absolute',
    bottom: SPACING.xxl,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    ...FONTS.regular,
    color: COLORS.textMuted,
  },
  brandFooter: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.textSecondary,
    letterSpacing: 1.5,
    marginTop: 2,
  },
});
