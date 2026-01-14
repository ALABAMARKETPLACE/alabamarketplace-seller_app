import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Modal,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Controller } from 'react-hook-form';
import CountryCode from '../../config/countryCode.json';
import FONTS from '../../config/fonts';

interface PhoneValue {
  code: string;
  phonenumber: string;
}

interface Props {
  control: any;
  setValue: any;
  name: string;
  rules?: any;
  label?: string;
  placeholder?: string;
}

const PhoneInputWithCountryCode = ({
  control,
  setValue,
  name,
  rules,
  label = 'Phone Number',
  placeholder = 'Enter phone number',
}: Props) => {
  const [modalVisible, setModalVisible] = useState(false);

  const renderCountryItem = ({
    item,
  }: {
    item: { dial_code: string; name: string; numLength: string };
  }) => (
    <TouchableOpacity
      style={styles.countryItem}
      onPress={() => {
        setModalVisible(false);
        const currentValue = control._formValues[name] || {
          code: '+91',
          phonenumber: '',
        };
        setValue(name, {
          ...currentValue,
          code: item.dial_code,
        }, { shouldValidate: true });
      }}
    >
      <Text style={styles.countryText}>
        {`${item.name} (${item.dial_code})`}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Controller
      control={control}
      name={name}
      rules={{
        validate: (value: PhoneValue) => {
          const selectedCountry = CountryCode.find(
            (c) => c.dial_code === value.code
          );
          const requiredLength = selectedCountry?.numLength
            ? parseInt(selectedCountry.numLength)
            : 10;

          if (!value.phonenumber || value.phonenumber.length !== requiredLength) {
            return `Phone number must be ${requiredLength} digits for ${selectedCountry?.name || 'this country'}`;
          }

          return true;
        },
        ...rules,
      }}
      render={({ field: { value, onChange }, fieldState }) => {
        const phoneValue: PhoneValue = value || {
          code: '+91',
          phonenumber: '',
        };

        const selectedCountry = CountryCode.find(
          (country) => country.dial_code === phoneValue.code
        );
        const maxLength = selectedCountry?.numLength
          ? parseInt(selectedCountry.numLength)
          : 10;

        return (
          <View style={styles.container}>
            <View style={styles.row}>
              <View style={styles.codeInputWrapper}>
                <Text style={styles.inputLabel}>Code</Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(true)}
                  style={styles.codeInputContainer}
                >
                  <TextInput
                    style={[styles.input, styles.codeInput]}
                    value={phoneValue.code}
                    editable={false}
                    placeholder="+91"
                    placeholderTextColor="#999"
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.phoneInputWrapper}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <TextInput
                  style={[styles.input, styles.phoneInput]}
                  placeholder={placeholder}
                  keyboardType="number-pad"
                  value={phoneValue.phonenumber}
                  onChangeText={(phonenumber) =>
                    onChange({ ...phoneValue, phonenumber })
                  }
                  maxLength={maxLength}
                />
              </View>
            </View>
            {fieldState?.error?.message && (
              <Text style={styles.errorText}>{fieldState.error.message}</Text>
            )}

            {/* Modal */}
            <Modal
              visible={modalVisible}
              animationType="slide"
              transparent={true}
              onRequestClose={() => setModalVisible(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <Text style={styles.modalTitle}>Select Country Code</Text>
                  <FlatList
                    data={CountryCode}
                    renderItem={renderCountryItem}
                    keyExtractor={(item, index) =>
                      `${item.dial_code}-${index}`
                    }
                  />
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.closeButtonText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          </View>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    fontFamily: FONTS.SemiBold,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  codeInputWrapper: {
    flex: 1,
  },
  phoneInputWrapper: {
    flex: 3,
    marginLeft: 8,
  },
  inputLabel: {
    fontSize: 13,
    fontFamily: FONTS.SemiBold,
    color: '#333',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: '#000',
    fontFamily: FONTS.Medium,
    backgroundColor: '#fff',
  },
  codeInputContainer: {},
  codeInput: {
    opacity: 1,
    color: '#000',
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 20,
    fontFamily: FONTS.Medium,
  },
  phoneInput: {
    flex: 1,
  },
  errorText: {
    color: 'red',
    marginTop: 4,
    fontSize: 12,
    fontFamily: FONTS.Regular,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: FONTS.SemiBold,
    marginBottom: 12,
    textAlign: 'center',
  },
  countryItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  countryText: {
    fontSize: 16,
    fontFamily: FONTS.Medium,
  },
  closeButton: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#007BFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: FONTS.SemiBold,
  },
});

export default PhoneInputWithCountryCode;