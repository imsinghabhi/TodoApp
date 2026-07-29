import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/types';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { IGInput } from '../../components/common/IGInput';
import { GradientButton } from '../../components/common/GradientButton';
import { Icon } from '../../components/common/Icon';
import { useAuth } from '../../context/AuthContext';
import { validators } from '../../utils/validators';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { logIn, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleLogin = async () => {
    let hasError = false;

    if (!email.trim()) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!validators.isValidEmail(email)) {
      setEmailError('Please enter a valid email address');
      hasError = true;
    } else {
      setEmailError(null);
    }

    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    } else {
      setPasswordError(null);
    }

    if (hasError) return;

    try {
      await logIn(email, password);
    } catch (err: any) {
      Alert.alert('Login Error', err.message || 'Unable to log in');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.topSpace} />

          {/* Instagram Brand Header */}
          <View style={styles.brandContainer}>
            <LinearGradient
              colors={COLORS.primaryGradient as unknown as string[]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.brandLogo}>
              <Icon name="instagram" size={40} color={COLORS.textWhite} />
            </LinearGradient>
            <Text style={styles.brandTitle}>TodoGram</Text>
            <Text style={styles.brandSub}>Log in to access your todo lists</Text>
          </View>

          {/* Input Form */}
          <View style={styles.formContainer}>
            <IGInput
              leftIcon="mail"
              placeholder="Phone number, username, or email"
              value={email}
              onChangeText={(txt) => {
                setEmail(txt);
                if (emailError) setEmailError(null);
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              error={emailError}
            />

            <IGInput
              leftIcon="lock"
              placeholder="Password"
              value={password}
              onChangeText={(txt) => {
                setPassword(txt);
                if (passwordError) setPasswordError(null);
              }}
              isPassword
              error={passwordError}
            />

            <GradientButton
              title="Log In"
              onPress={handleLogin}
              loading={isLoading}
              style={styles.loginBtn}
            />
          </View>

          <View style={styles.flexOne} />

          {/* Footer Navigation Link */}
          <View style={styles.footerContainer}>
            <View style={styles.divider} />
            <View style={styles.signupRow}>
              <Text style={styles.noAccountText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.signupText}>Sign Up.</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flexOne: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  topSpace: {
    height: 20,
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  brandLogo: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  brandTitle: {
    fontSize: 36,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    letterSpacing: -1,
  },
  brandSub: {
    fontSize: 13,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  formContainer: {
    width: '100%',
  },
  loginBtn: {
    marginTop: SPACING.md,
  },
  footerContainer: {
    marginTop: SPACING.xxl,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noAccountText: {
    fontSize: 13,
    ...FONTS.regular,
    color: COLORS.textSecondary,
  },
  signupText: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.igBlue,
  },
});
