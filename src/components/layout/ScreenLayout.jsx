import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import NavBar from './NavBar';
import { COLORS, SIZES, SPACING } from '../../constants/theme';

const KEYBOARD_DISMISS_MODE = Platform.OS === 'ios' ? 'interactive' : 'on-drag';

/**
 * Standard screen wrapper.
 *
 * - draws under the status bar and pads by the safe-area insets
 * - optional NavBar
 * - scrollable content that stays above the keyboard
 *   (KeyboardAvoidingView – needed on Android too because the app
 *   runs edge-to-edge, where adjustResize has no effect)
 * - optional footer pinned to the bottom
 *
 * @param {object}    navBar          - NavBar props; omit for no nav bar
 * @param {ReactNode} footer          - pinned bottom content
 * @param {number}    footerGap       - space between footer and home indicator
 * @param {number}    footerTopPadding
 * @param {string}    backgroundColor
 * @param {object}    contentStyle    - style for the scroll content container
 * @param {boolean}   inTabs          - screen sits above the tab bar (the tab bar
 *                                      already covers the bottom safe area)
 */
const ScreenLayout = ({
  navBar,
  footer,
  footerGap = SPACING.md,
  footerTopPadding = SPACING.xl,
  backgroundColor = COLORS.white,
  contentStyle,
  inTabs = false,
  children,
}) => {
  const insets = useSafeAreaInsets();
  const bottomInset = inTabs ? SPACING.s24 : Math.max(insets.bottom, SIZES.minBottomInset);

  return (
    <View style={[styles.screen, { backgroundColor, paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {navBar ? <NavBar {...navBar} /> : null}

      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={KEYBOARD_DISMISS_MODE}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.content, !footer && { paddingBottom: bottomInset }, contentStyle]}>
            {children}
          </View>
        </ScrollView>

        {footer ? (
          <View
            style={[
              styles.footer,
              { paddingTop: footerTopPadding, paddingBottom: bottomInset + footerGap },
            ]}
          >
            {footer}
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: SPACING.screenX,
  },
  footer: {
    paddingHorizontal: SPACING.screenX,
    gap: SPACING.xl,
  },
});

export default ScreenLayout;
