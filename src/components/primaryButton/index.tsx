import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import COLOR from '../../config/colors';
import FONTS from '../../config/fonts';

interface PrimaryButtonProps {
  icon?: React.ReactNode;
  title: string;
  onPress: () => void;
  style?: ViewStyle; // Allow custom styles
  accessibilityLabel?: string;
  disabled?: boolean;
  loading?: boolean;
}

const PrimaryButton = ({
  icon,
  title,
  onPress,
  style,
  accessibilityLabel,
  disabled,
  loading
}: PrimaryButtonProps) => {
  return (
    <TouchableOpacity
      style={[styles.box1, disabled && styles.disabled, style]} // Conditionally apply disabled style
      onPress={onPress}
      accessibilityLabel={accessibilityLabel || title}
      disabled={disabled}
    >
      {icon}
      <Text style={[styles.title, disabled && styles.disabledText]}> {/* Optional: Style text when disabled */}
        {title}
      </Text>
      {loading && <ActivityIndicator size={20} color={COLOR.white}/>}
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  box1: {
    padding: 18,
    backgroundColor: COLOR.primary,
    // height: 55,
    borderRadius: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  title: {
    fontFamily: FONTS.Medium,
    fontSize: 16,
    color: COLOR.white,
  },
  disabled: {
    backgroundColor: COLOR.grey5, // Example: Gray background when disabled
    opacity: 0.6, // Slightly transparent to indicate disabled state
  },
  disabledText: {
    color: COLOR.grey8, // Example: Lighter text color when disabled
  },
});