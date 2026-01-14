import React from 'react';
import {StyleSheet, TextInput, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Ensure you have this package installed
import COLOR from '../../config/colors';

const SearchBar: React.FC<any> = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  style,
  onFilterApply,
  showFilterIcon = false,
  onClear
}) => {
  const handleClearText = () => {
    if (onChangeText) {
      onChangeText('');
      onClear()
    }
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.inputContainer}>
        <Icon name="search" size={20} color={COLOR.grey7} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLOR.grey7}
          autoCapitalize="none"
          returnKeyType="search"
        />
        {value?.length > 0 && (
          <TouchableOpacity
            onPress={handleClearText}
            style={styles.clearButton}>
            <Icon name="clear" size={20} color="#888" />
          </TouchableOpacity>
        )}
      <View style={styles.separator} />
        {showFilterIcon && (
          <TouchableOpacity style={styles.filterButton} onPress={onFilterApply}>
            <Icon name="filter-list" size={24} color={COLOR.primary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLOR.white,
    borderRadius: 8,
    marginHorizontal: 20,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    padding: 10,
    fontSize: 16,
    color: COLOR.black,
  },
  clearButton: {
    padding: 4,
  },
  filterButton: {
    padding: 8,
  },
  separator: {
    width: 1,
    backgroundColor: '#ccc',
    height: 24, // Adjust height to match your design
    marginHorizontal: 4, // Space around the separator
  },
});

export default SearchBar;