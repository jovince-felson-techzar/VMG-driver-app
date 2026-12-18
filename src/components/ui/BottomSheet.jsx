import React, { memo, useCallback, useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ANIMATION, COLORS, CONTROL_SIZES, RADIUS, SHADOWS, SIZES, SPACING } from '../../constants/theme';

/**
 * Animated bottom sheet shown in a modal over a dimmed backdrop.
 * Rendered only while open; animations run on the native thread.
 * The sheet moves up with the keyboard, so it can hold text inputs.
 *
 * @param {boolean}            visible
 * @param {Function}           onClose     - called after the sheet has closed
 * @param {boolean}            grabber     - show the drag handle at the top
 * @param {boolean}            dismissable - backdrop tap / back button closes it (default true)
 * @param {ReactNode|Function} children    - content, or `close => content` to
 *                                           close the sheet with its animation
 * @param {object}             style       - sheet styles (background, radius, padding)
 */
const BottomSheet = ({ visible, onClose, grabber = false, dismissable = true, children, style }) => {
  const insets = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: ANIMATION.sheet,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }
  }, [progress, visible]);

  const close = useCallback(
    callback => {
      Animated.timing(progress, {
        toValue: 0,
        duration: ANIMATION.sheet,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(() => {
        onClose?.();
        if (typeof callback === 'function') {
          callback();
        }
      });
    },
    [onClose, progress],
  );

  const requestClose = useCallback(() => {
    if (dismissable) {
      close();
    }
  }, [close, dismissable]);

  if (!visible) {
    return null;
  }

  const sheetStyle = {
    maxHeight: screenHeight * SIZES.sheetMaxHeightRatio,
    paddingBottom: Math.max(insets.bottom, SIZES.minBottomInset),
    transform: [
      { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [screenHeight, 0] }) },
    ],
  };

  return (
    <Modal
      visible
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={requestClose}
    >
      <Animated.View style={[styles.backdrop, { opacity: progress }]}>
        <Pressable style={styles.fill} onPress={requestClose} accessibilityLabel="Close" />
      </Animated.View>

      <KeyboardAvoidingView style={styles.fill} behavior="padding" pointerEvents="box-none">
        <View style={styles.fill} pointerEvents="none" />
        <Animated.View style={[styles.sheet, sheetStyle, style]}>
          {grabber ? <View style={styles.grabber} /> : null}
          {typeof children === 'function' ? children(close) : children}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.backdrop,
  },
  sheet: {
    paddingHorizontal: SPACING.screenX,
    borderTopLeftRadius: RADIUS.xxxxl,
    borderTopRightRadius: RADIUS.xxxxl,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.sheet,
  },
  grabber: {
    alignSelf: 'center',
    width: CONTROL_SIZES.grabber.width,
    height: CONTROL_SIZES.grabber.height,
    marginTop: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.radioBorder,
  },
});

export default memo(BottomSheet);
