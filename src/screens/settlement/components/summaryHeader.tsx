import React from 'react';
import { View, TouchableOpacity, Text, Platform, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FONTS from '../../../config/fonts';

const EnhancedOrderSummaryHeader = ({ filterOption, setFilterModal, clear }:any) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.searchBox}
          onPress={() => setFilterModal(true)}
          activeOpacity={0.7}
          accessible
          accessibilityLabel="Open filter options"
          accessibilityHint="Tap to select order summary filter"
        >
          <Text
            style={styles.searchBoxInput}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {filterOption?.text ?? 'Order Summary'}
          </Text>
          <Ionicons
            size={20}
            color={'#6B7280'}
            name="chevron-down-outline"
            style={styles.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.clearButton}
          onPress={clear}
          activeOpacity={0.7}
          accessible
          accessibilityLabel="Clear filter"
          accessibilityHint="Tap to reset the filter selection"
        >
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // paddingHorizontal: 16,
    paddingVertical: 12,
    // backgroundColor: '#F9FAFB',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 10 : 9,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 1,
  },
  searchBoxInput: {
    flex: 1,
    fontFamily: FONTS.Medium,
    fontSize: 16,
    color: '#111827',
    paddingVertical: 0,
    marginRight: 8,
  },
  icon: {
    marginLeft: 4,
  },
  clearButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearText: {
    color: '#EF4444',
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
  },
});

export default EnhancedOrderSummaryHeader;