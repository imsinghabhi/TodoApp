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

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const { signUp, isLoading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

  const handleSignUp = async () => {
    let hasError = false;

    if (!name.trim()) {
      setNameError('Full name is required');
      hasError = true;
    } else {
      setNameError(null);
    }

    if (!email.trim()) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!validators.isValidEmail(email)) {
      setEmailError('Please enter a valid email address');
      hasError = true;
    } else {
      setEmailError(null);
    }

    const passValidation = validators.isValidPassword(password);
    if (!passValidation.isValid) {
      setPasswordError(passValidation.message || 'Invalid password');
      hasError = true;
    } else {
      setPasswordError(null);
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      hasError = true;
    } else {
      setConfirmPasswordError(null);
    }

    if (hasError) return;

    try {
      await signUp(email, password, name.trim());
    } catch (err: any) {
      Alert.alert('Sign Up Error', err.message || 'Could not create account');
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

          {/* Brand Header */}
          <View style={styles.brandContainer}>
            <LinearGradient
              colors={COLORS.primaryGradient as unknown as string[]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.brandLogo}>
              <Icon name="check-circle" size={40} color={COLORS.textWhite} />
            </LinearGradient>
            <Text style={styles.brandTitle}>TodoGram</Text>
            <Text style={styles.brandSub}>Create an account to get started</Text>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            <IGInput
              leftIcon="user"
              placeholder="Full Name"
              value={name}
              onChangeText={(txt) => {
                setName(txt);
                if (nameError) setNameError(null);
              }}
              error={nameError}
            />

            <IGInput
              leftIcon="mail"
              placeholder="Email address"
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
              placeholder="Password (min 6 chars)"
              value={password}
              onChangeText={(txt) => {
                setPassword(txt);
                if (passwordError) setPasswordError(null);
              }}
              isPassword
              error={passwordError}
            />

            <IGInput
              leftIcon="lock"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChangeText={(txt) => {
                setConfirmPassword(txt);
                if (confirmPasswordError) setConfirmPasswordError(null);
              }}
              isPassword
              error={confirmPasswordError}
            />

            <GradientButton
              title="Sign Up"
              onPress={handleSignUp}
              loading={isLoading}
              style={styles.signupBtn}
            />
          </View>

          <View style={styles.flexOne} />

          {/* Footer Navigation Link */}
          <View style={styles.footerContainer}>
            <View style={styles.divider} />
            <View style={styles.loginRow}>
              <Text style={styles.alreadyText}>Have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLinkText}>Log In.</Text>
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
    height: 10,
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  brandLogo: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  brandTitle: {
    fontSize: 32,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    letterSpacing: -1,
  },
  brandSub: {
    fontSize: 13,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  formContainer: {
    width: '100%',
  },
  signupBtn: {
    marginTop: SPACING.md,
  },
  footerContainer: {
    marginTop: SPACING.xl,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alreadyText: {
    fontSize: 13,
    ...FONTS.regular,
    color: COLORS.textSecondary,
  },
  loginLinkText: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.igBlue,
  },
});
