import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Dimensions,
  ScrollView,
} from 'react-native';
import Modal from 'react-native-modal';
import COLOR from '../../../config/colors';
import FONTS from '../../../config/fonts';
import PrimaryButton from '../../../components/primaryButton';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Optional: Import an icon library (uncomment if you use one)
// import Icon from 'react-native-vector-icons/MaterialIcons';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const CategoryBar = (props: any) => {
  const [activeId, setActiveId] = useState<string | null>(props?.categoryId);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = props?.item?.filter((item: { _id: string; name: string }) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApply = () => {
    props?.onApply(activeId);
    props?.onClose();
  };

  const handleCancel = () => {
    setActiveId(null);
    props?.onClose();
  };

  return (
    <Modal
      isVisible={props?.open}
      onBackdropPress={props?.onClose}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.3}
    >
      <View style={styles.modalContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Select Category</Text>
          <TouchableOpacity onPress={props?.onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search categories..."
            placeholderTextColor={COLOR.grey7}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {filteredItems?.length > 0 ? (
            <View style={styles.itemsContainer}>
              {filteredItems.map((item: { _id: string; name: string }) => (
                <TouchableOpacity
                  key={item._id}
                  style={[
                    styles.itemContainer,
                    activeId === item._id ? styles.activeItem : styles.inactiveItem,
                  ]}
                  onPress={() => setActiveId(item._id)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.text,
                      activeId === item._id ? styles.activeText : styles.inactiveText,
                    ]}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.noDataContainer}>
              {/* Replace with an icon if using a library like react-native-vector-icons */}
              <Ionicons name="libr" color={COLOR.grey6} size={82}/>
              <Text style={styles.noDataText}>No categories found</Text>
            </View>
          )}
        </ScrollView>
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Cancel"
            onPress={handleCancel}
            style={styles.cancelButton}
          />
          <PrimaryButton
            title="Apply"
            onPress={handleApply}
            disabled={!activeId}
            style={styles.applyButton}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLOR.white,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: FONTS.Bold,
    color: COLOR.black,
  },
  closeButton: {
    padding: 8,
  },
  closeButtonText: {
    fontSize: 18,
    color: COLOR.black,
    fontFamily: FONTS.Medium,
  },
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    backgroundColor: COLOR.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: SCREEN_HEIGHT * 0.6,
  },
  searchInput: {
    backgroundColor: COLOR.grey1,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    fontFamily: FONTS.Regular,
    color: COLOR.black,
    marginBottom: 16,
  },
  itemsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  itemContainer: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  activeItem: {
    backgroundColor: COLOR.primary,
  },
  inactiveItem: {
    backgroundColor: COLOR.grey3,
  },
  text: {
    fontSize: 14,
    fontFamily: FONTS.Medium,
  },
  activeText: {
    color: COLOR.white,
  },
  inactiveText: {
    color: COLOR.black,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  cancelButton: {
    backgroundColor: COLOR.grey7,
    flex: 1,
    marginRight: 8,
  },
  applyButton: {
    flex: 1,
    marginLeft: 8,
  },
  noDataContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  noDataIcon: {
    fontSize: 40,
    color: COLOR.grey7,
    marginBottom: 8,
  },
  noDataText: {
    fontSize: 16,
    fontFamily: FONTS.Regular,
    color: COLOR.grey7,
  },
});

export default CategoryBar;