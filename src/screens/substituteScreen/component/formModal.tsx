import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
  ScrollView,
} from 'react-native';
import React, { useEffect, useRef } from 'react';
import Modal from 'react-native-modal';
import styles from '../styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLOR from '../../../config/colors';
import InputBox from '../../../components/inputBox';
import PrimaryButton from '../../../components/primaryButton';
import { useForm, Controller, useWatch } from 'react-hook-form';

const FormModal = (props: any) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      availableQuantity: '',
      remark: '',
    },
  });

  const watchQuantity = useWatch({
    control,
    name: 'availableQuantity',
  });

  const numericWatchQuantity = Number(watchQuantity);
  const threshold = Number(props?.quantity || 0);
  const isQuantityTooHigh =
    watchQuantity !== '' && numericWatchQuantity >= threshold;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  useEffect(() => {
    if (!props?.open) {
      reset();
    }
  }, [props?.open, reset]);

  const onSubmit = (data: any) => {
    props?.onSubmit?.(data);
  };

  return (
    <Modal
      isVisible={props?.open}
      onBackButtonPress={props?.onClose}
      style={[styles.modalContainer, { margin: 0 }]}
    >
      <Animated.View
        style={[
          styles.modalBox1,
          styles.modalContent,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            borderRadius: 12,
            padding: 20,
            backgroundColor: COLOR.white,
            maxHeight: '80%',
            flexShrink: 1,
          },
        ]}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
            }}
          >
            <Text style={styles.header}>Add Quantity & Remarks</Text>
            <TouchableOpacity
              onPress={() => props?.onClose()}
              style={{
                padding: 5,
                borderRadius: 20,
                backgroundColor: COLOR.grey1,
              }}
            >
              <Ionicons
                name="close-outline"
                size={24}
                color={COLOR.black}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.txt1}>
            Note: Fields are optional. Submitting without filling will place the order directly.
          </Text>

          <View style={{ gap: 10 }}>
            <Controller
              control={control}
              name="availableQuantity"
              rules={{
                pattern: {
                  value: /^\d*$/,
                  message: 'Please enter a valid quantity',
                },
                validate: (value) => {
                  if (value === '') return true;
                  const numericValue = Number(value);
                  if (numericValue >= threshold) {
                    return `Quantity must be less than ${threshold}`;
                  }
                  return true;
                },
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <InputBox
                  label="Available Quantity"
                  placeholder={`Enter quantity (less than ${threshold})`}
                  keyboardType="numeric"
                  boxStyle={{
                    backgroundColor: COLOR.white,
                    borderRadius: 8,
                  }}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  errorMessage={errors?.availableQuantity?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="remark"
              render={({ field: { onChange, onBlur, value } }) => (
                <InputBox
                  label="Remarks"
                  placeholder="Add any notes or special instructions..."
                  rows={5}
                  multiline={true}
                  textAlignVertical="top"
                  boxStyle={{
                    backgroundColor: COLOR.white,
                    borderRadius: 8,
                  }}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                />
              )}
            />
          </View>

          {(errors?.availableQuantity?.message || isQuantityTooHigh) && (
            <Text style={[styles.errorMsg, { paddingTop: 16 }]}>
              {errors?.availableQuantity?.message ||
                `Quantity must be less than ${threshold}`}
            </Text>
          )}

          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <PrimaryButton
              style={{
                flex: 0.7,
                backgroundColor: COLOR.grey6,
              }}
              title="Cancel"
              onPress={() => props?.onClose()}
            />
            <PrimaryButton
              style={{
                flex: 1,
                opacity: isQuantityTooHigh ? 0.5 : 1,
              }}
              title="Place Order"
              onPress={handleSubmit(onSubmit)}
              loading={props?.loading}
              disabled={isQuantityTooHigh}
            />
          </View>
        </ScrollView>
      </Animated.View>
    </Modal>
  );
};

export default FormModal;
