import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import Modal from 'react-native-modal';
import COLOR from '../../../config/colors';
import FONTS from '../../../config/fonts';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const CategoryBar = (props:any) => {
  const [activeValue, setActiveValue] = useState(props?.categoryId);

  // Update active value when props change
  useEffect(() => {
    setActiveValue(props?.categoryId);
  }, [props?.categoryId]);

  const handleSelectCategory = (value:any) => {
    setActiveValue(value);
    props?.onApply(value);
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
          {props?.item?.length > 0 ? (
            <View style={styles.itemsContainer}>
              {props.item.map((item:any) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.itemContainer,
                    activeValue === item.value ? styles.activeItem : styles.inactiveItem,
                  ]}
                  onPress={() => handleSelectCategory(item.value)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.text,
                      activeValue === item.value ? styles.activeText : styles.inactiveText,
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
              <Ionicons name="list" color={COLOR.grey6} size={82}/>
              <Text style={styles.noDataText}>No categories found</Text>
            </View>
          )}
        </ScrollView>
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
  noDataContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  noDataText: {
    fontSize: 16,
    fontFamily: FONTS.Regular,
    color: COLOR.grey7,
  }
});

export default CategoryBar;