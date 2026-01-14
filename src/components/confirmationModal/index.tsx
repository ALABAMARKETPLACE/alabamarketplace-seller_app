import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import COLOR from '../../config/colors';

const ConfirmationModal = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
}: any) => {
  return (
    <Modal
      isVisible={visible}
      style={styles.modalBackground}
      backdropOpacity={0.4}
      onBackdropPress={onCancel}
      onBackButtonPress={onCancel}
      avoidKeyboard={true}
      useNativeDriver={true}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.title}>{title}</Text>
        </View>
        <View style={styles.modalBody}>
          <Text style={styles.message}>{message}</Text>
        </View>
        <View style={styles.modalFooter}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={onCancel}
            activeOpacity={0.7}
          >
            <Text style={styles.cancelButtonText}>{cancelText}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.confirmButton]}
            onPress={onConfirm}
            activeOpacity={0.7}
          >
            <Text style={styles.confirmButtonText}>{confirmText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    justifyContent:'flex-end',
    margin: 0,
  },
  modalContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeader: {
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderBottomWidth: 0,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLOR.grey8,
    letterSpacing: -0.2,
  },
  modalBody: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  message: {
    fontSize: 16,
    color: COLOR.grey7,
    lineHeight: 24,
    fontWeight: '400',
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 20,
    gap: 12,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: COLOR.grey2,
  },
  confirmButton: {
    backgroundColor: COLOR.primary,
  },
  cancelButtonText: {
    color: COLOR.grey8,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
});

export default ConfirmationModal;