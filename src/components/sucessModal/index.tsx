import { StyleSheet, Text, View, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import Modal from 'react-native-modal';
import Feather from 'react-native-vector-icons/Feather';

const { width } = Dimensions.get('window');
const ToastModal = ({
  visible = false,
  onClose,
  type = 'success',
  message = '',
  duration = 3000,
  customStyles = {}
}:any) => {
  const [isVisible, setIsVisible] = useState(visible);

  // Handle visibility changes from props
  useEffect(() => {
    setIsVisible(visible);
    
    // Auto-close after duration
    if (visible) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onClose) onClose();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onClose]);

  // Determine icon and colors based on type
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          backgroundColor: '#4CAF50',
          icon: 'check-circle',
          iconColor: '#FFFFFF'
        };
      case 'danger':
        return {
          backgroundColor: '#F44336',
          icon: 'alert-circle',
          iconColor: '#FFFFFF'
        };
      default:
        return {
          backgroundColor: '#4CAF50',
          icon: 'check-circle',
          iconColor: '#FFFFFF'
        };
    }
  };

  const typeStyles = getTypeStyles();

  return (
    <Modal
      isVisible={isVisible}
      backdropOpacity={0}
      animationIn="fadeInDown"
      animationOut="fadeOutUp"
      animationInTiming={500}
      animationOutTiming={500}
      backdropTransitionInTiming={500}
      backdropTransitionOutTiming={500}
      style={styles.modalContainer}
      onBackdropPress={() => {
        setIsVisible(false);
        if (onClose) onClose();
      }}
    >
      <View
        style={[
          styles.toastContainer,
          { backgroundColor: typeStyles.backgroundColor },
          customStyles.container
        ]}
      >
        <Feather
          name={typeStyles.icon}
          size={24}
          color={typeStyles.iconColor}
          style={styles.icon}
        />
        <Text style={[styles.message, customStyles.message]}>
          {message}
        </Text>
      </View>
    </Modal>
  );
};

export default ToastModal;

const styles = StyleSheet.create({
  modalContainer: {
    justifyContent: 'flex-start',
    margin: 0,
    paddingTop: 60,
    alignItems: 'center',
  },
  toastContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    width: width * 0.9,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  icon: {
    marginRight: 10,
  },
  message: {
    color: '#FFFFFF',
    fontSize: 16,
    flex: 1,
  },
});