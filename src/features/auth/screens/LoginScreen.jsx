import React, { useCallback, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import FieldRow from '../../../components/ui/FieldRow';
import GroupedList from '../../../components/ui/GroupedList';
import IconBox from '../../../components/ui/IconBox';
import {
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
} from '../../../constants/theme';
import {
  LoginEyeIcon,
  LoginLockIcon,
  LoginMailIcon,
  LoginPhoneIcon,
  LoginTruckIcon,
} from '../../../assets/icons';
import { useCallDispatch, useSignIn } from '../hooks';

const logoCard = require('../../../assets/images/logo-card.png');

const LoginScreen = () => {
  const passwordRef = useRef(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisible = useCallback(() => setPasswordVisible(v => !v), []);
  const focusPassword = useCallback(() => passwordRef.current?.focus(), []);

  // POST /auth/login → Home (driver accounts only).
  const [signIn, signingIn] = useSignIn();
  const handleSignIn = useCallback(() => signIn(email, password), [signIn, email, password]);
  const callDispatch = useCallDispatch();

  return (
    <ScreenLayout
      contentStyle={styles.content}
      footerGap={SPACING.xl}
      footer={
        <Pressable
          onPress={callDispatch}
          accessibilityRole="button"
          style={({ pressed }) => [styles.footerRow, pressed && styles.pressed]}
        >
          <IconBox Icon={LoginPhoneIcon} size={ICON_SIZES.sm} />
          <AppText variant="subheadline" color={COLORS.textSecondary}>
            Trouble signing in? Call dispatch
          </AppText>
        </Pressable>
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoCard}>
          <Image source={logoCard} style={styles.logo} resizeMode="contain" />
        </View>
        <View style={styles.chip}>
          <IconBox Icon={LoginTruckIcon} size={ICON_SIZES.sm} />
          <AppText variant="footnoteSemiBold" color={COLORS.primary}>
            Driver app
          </AppText>
        </View>
        <AppText variant="largeTitle" style={styles.title} accessibilityRole="header">
          Welcome, driver
        </AppText>
        <AppText variant="body" color={COLORS.textSecondary} style={styles.subtitle}>
          Sign in with the email and password from VMG dispatch.
        </AppText>
      </View>

      {/* Form */}
      <GroupedList separatorInset={SIZES.fieldSeparatorInset} style={styles.credentials}>
        <FieldRow
          LeftIcon={LoginMailIcon}
          placeholder="Enter your email address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="username"
          returnKeyType="next"
          onSubmitEditing={focusPassword}
          submitBehavior="submit"
        />
        <FieldRow
          ref={passwordRef}
          LeftIcon={LoginLockIcon}
          RightIcon={LoginEyeIcon}
          onRightIconPress={togglePasswordVisible}
          rightIconLabel={passwordVisible ? 'Hide password' : 'Show password'}
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!passwordVisible}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="password"
          textContentType="password"
          returnKeyType="done"
          onSubmitEditing={handleSignIn}
        />
      </GroupedList>

      <View style={styles.forgotRow}>
        <Pressable hitSlop={SPACING.md} accessibilityRole="button">
          <AppText variant="subheadlineMedium" color={COLORS.primary}>
            Forgot password?
          </AppText>
        </Pressable>
      </View>

      {/* Actions */}
      <Button
        variant="primary"
        title={signingIn ? 'Signing in…' : 'Sign In'}
        onPress={handleSignIn}
        disabled={signingIn}
        style={styles.signIn}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingTop: SPACING.s48,
  },
  header: {
    alignItems: 'center',
  },
  logoCard: {
    width: SIZES.logoCard,
    height: SIZES.logoCard,
    borderRadius: RADIUS.xxxxl,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.borderSubtle,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: SHADOWS.logo,
  },
  logo: {
    width: SIZES.logo.width,
    height: SIZES.logo.height,
  },
  chip: {
    marginTop: SPACING.s24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryTint,
  },
  title: {
    marginTop: SPACING.xl,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  credentials: {
    marginTop: SPACING.s36,
  },
  forgotRow: {
    marginTop: SPACING.xxl,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  signIn: {
    marginTop: SPACING.s28,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
});

export default LoginScreen;
