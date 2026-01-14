import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
  Dimensions,
  BackHandler,
  Vibration,
} from 'react-native';
import { useNotification } from '../../context/notificationContext';
import FONTS from '../../config/fonts';
import COLOR from '../../config/colors';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

// Pattern for vibration (milliseconds)
// This creates a pattern with 500ms vibration, 300ms pause, repeat
const VIBRATION_PATTERN = [500, 300];

const NotificationModal = () => {
  const { showModal, notification, hideNotification } = useNotification();
  const Settings = useSelector((state: any) => state?.Settings?.Settings);
  const scaleValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;
  
  // Handle vibration when modal opens/closes
  useEffect(() => {
    if (showModal) {
      // Start continuous vibration
      Vibration.vibrate(VIBRATION_PATTERN, true); // true means repeat indefinitely
    } else {
      // Cancel vibration when modal is closed
      Vibration.cancel();
    }
    
    // Clean up vibration when component unmounts
    return () => {
      Vibration.cancel();
    };
  }, [showModal]);
  
  // Add back button handler
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (showModal) {
        hideNotification();
        return true; // Prevent default back behavior
      }
      return false;
    });

    return () => backHandler.remove();
  }, [showModal, hideNotification]);

  // Handle animations
  useEffect(() => {
    if (showModal) {
      // Reset animation values first if needed
      scaleValue.setValue(0);
      opacityValue.setValue(0);
      
      // Start showing animations
      Animated.parallel([
        Animated.spring(scaleValue, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(opacityValue, {
          toValue: 1,
          duration: 300,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Start hiding animations
      Animated.parallel([
        Animated.timing(scaleValue, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacityValue, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [showModal, scaleValue, opacityValue]);

  const handleAcknowledge = () => {
    hideNotification();
  };
  
  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={showModal}
      onRequestClose={hideNotification}
      statusBarTranslucent={true}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.modalView,
            {
              transform: [{ scale: scaleValue }],
              opacity: opacityValue,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Icon name="check-circle" size={28} color={COLOR.accent} />
            </View>
            <Text style={styles.modalTitle}>{notification?.title || 'Order Confirmed'}</Text>
          </View>

          {/* Order Details */}
          {notification?.data && (
            <View style={styles.detailsCard}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Order Number</Text>
                <Text style={styles.detailValue}>#{notification.data.orderNumber}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Date</Text>
                <Text style={styles.detailValue}>{notification.data.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Customer</Text>
                <Text style={styles.detailValue}>{notification.data.customer}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Status</Text>
                <Text style={[styles.detailValue, styles.statusText]}>
                  {notification.data.status}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Total Amount</Text>
                <Text style={styles.detailValue}>
                  {Settings?.currency} {notification.data.amount}
                </Text>
              </View>
            </View>
          )}

          {/* Actions */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.acknowledgeButton}
              onPress={handleAcknowledge}
              activeOpacity={0.7}
              accessibilityLabel="Acknowledge the order"
            >
              <Text style={styles.acknowledgeButtonText}>Acknowledge</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={hideNotification}
              activeOpacity={0.7}
              accessibilityLabel="Close modal"
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: width * 0.9,
    maxWidth: 380,
    backgroundColor: COLOR.white,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLOR.accent + '15', // Subtle background for icon
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontFamily: FONTS.Bold,
    fontSize: 22,
    color: COLOR.dark,
    marginLeft: 12,
    letterSpacing: 0.3,
  },
  detailsCard: {
    backgroundColor: COLOR.grey1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    fontFamily: FONTS.Medium,
    fontSize: 15,
    color: COLOR.grey7,
    flex: 1,
  },
  detailValue: {
    fontFamily: FONTS.Regular,
    fontSize: 15,
    color: COLOR.dark,
    flex: 1,
    textAlign: 'right',
  },
  statusText: {
    color: COLOR.success,
    fontFamily: FONTS.SemiBold,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  acknowledgeButton: {
    flex: 1,
    backgroundColor: COLOR.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: COLOR.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  acknowledgeButtonText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 16,
    color: COLOR.white,
    letterSpacing: 0.5,
  },
  closeButton: {
    flex: 1,
    backgroundColor: COLOR.grey3,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  closeButtonText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 16,
    color: COLOR.dark,
    letterSpacing: 0.5,
  },
});

export default NotificationModal;