import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import Modal from 'react-native-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import {GET} from '../../utils/apiCalls';
import API from '../../config/api';
import COLOR from '../../config/colors';

interface Step2Props {
  formData: any;
  onNext: (data: any) => void;
  onBack: () => void;
}

const Step2Business: React.FC<Step2Props> = ({formData, onNext, onBack}) => {
  const [storeName, setStoreName] = useState(formData.store_name || '');
  const [businessAddress, setBusinessAddress] = useState(formData.business_address || '');
  const [trnNumber, setTrnNumber] = useState(formData.trn_number || '');
  const [tradeLicenseNo, setTradeLicenseNo] = useState(formData.trade_licencse_no || '');
  const [selectedBusinessTypes, setSelectedBusinessTypes] = useState<any[]>(formData.business_types || []);
  const [settlementBank, setSettlementBank] = useState(formData.settlement_bank || '');
  const [accountNumber, setAccountNumber] = useState(formData.account_number || '');
  const [accountName, setAccountName] = useState(formData.account_name_or_code || '');

  const [banks, setBanks] = useState<any[]>([]);
  const [businessTypes, setBusinessTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingBanks, setLoadingBanks] = useState(false);
  const [validatingAccount, setValidatingAccount] = useState(false);
  const [bankVerified, setBankVerified] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const [showBankModal, setShowBankModal] = useState(false);
  const [showBusinessTypeModal, setShowBusinessTypeModal] = useState(false);
  const [selectedBankName, setSelectedBankName] = useState('');

  useEffect(() => {
    loadBanks();
    loadBusinessTypes();
  }, []);

  const loadBanks = async () => {
    setLoadingBanks(true);
    try {
      const response: any = await GET(API.PAYSTACK_BANKS);
      if (response.status && response.data) {
        setBanks(response.data);
      }
    } catch (error) {
      console.log('Failed to load banks:', error);
    } finally {
      setLoadingBanks(false);
    }
  };

  const loadBusinessTypes = async () => {
    try {
      const response: any = await GET(API.BUSINESS_TYPE);
      if (response.status && response.data) {
        setBusinessTypes(response.data);
      }
    } catch (error) {
      console.log('Failed to load business types:', error);
    }
  };

  const validateAccountNumber = async (accNumber: string, bankCode: string) => {
    if (!accNumber || !bankCode || accNumber.length < 10) {
      setBankVerified(false);
      setAccountName('');
      return;
    }

    setValidatingAccount(true);
    try {
      const response: any = await GET(API.PAYSTACK_RESOLVE_ACCOUNT, {
        account_number: accNumber,
        bank_code: bankCode,
      });

      if (response.status && response.data) {
        setAccountName(response.data.account_name);
        setBankVerified(true);
        Alert.alert('Success', `Account verified: ${response.data.account_name}`);
      } else {
        setAccountName('');
        setBankVerified(false);
        Alert.alert('Error', 'Could not verify this account number');
      }
    } catch (error) {
      setAccountName('');
      setBankVerified(false);
      Alert.alert('Error', 'Could not verify account. Please check your details.');
    } finally {
      setValidatingAccount(false);
    }
  };

  const handleBankSelect = (bank: any) => {
    setSettlementBank(bank.code);
    setSelectedBankName(bank.name);
    setShowBankModal(false);
    setBankVerified(false);
    setAccountName('');

    if (accountNumber.length === 10) {
      validateAccountNumber(accountNumber, bank.code);
    }
  };

  const handleAccountNumberChange = (value: string) => {
    setAccountNumber(value);
    setBankVerified(false);
    setAccountName('');

    if (value.length === 10 && settlementBank) {
      validateAccountNumber(value, settlementBank);
    }
  };

  const toggleBusinessType = (type: any) => {
    const exists = selectedBusinessTypes.find((t: any) => t.name === type.name);
    if (exists) {
      setSelectedBusinessTypes(selectedBusinessTypes.filter((t: any) => t.name !== type.name));
    } else {
      setSelectedBusinessTypes([...selectedBusinessTypes, type]);
    }
  };

  const validate = () => {
    const newErrors: any = {};

    if (!storeName.trim()) {
      newErrors.store_name = 'Store name is required';
    }
    if (!businessAddress.trim()) {
      newErrors.business_address = 'Business address is required';
    }
    if (!trnNumber.trim()) {
      newErrors.trn_number = 'Business registration number is required';
    }
    // Union membership number is now optional
    // if (!tradeLicenseNo.trim()) {
    //   newErrors.trade_licencse_no = 'Union membership number is required';
    // }
    if (selectedBusinessTypes.length === 0) {
      newErrors.business_types = 'Please select at least one business type';
    }
    if (!settlementBank) {
      newErrors.settlement_bank = 'Please select your bank';
    }
    if (!accountNumber || accountNumber.length !== 10) {
      newErrors.account_number = 'Account number must be 10 digits';
    }
    if (!bankVerified) {
      newErrors.account_name = 'Please verify your bank account';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;

    onNext({
      store_name: storeName.trim(),
      business_address: businessAddress.trim(),
      business_location: businessAddress.trim(),
      trn_number: trnNumber.trim(),
      trade_licencse_no: tradeLicenseNo.trim(),
      business_types: selectedBusinessTypes,
      settlement_bank: settlementBank,
      account_number: accountNumber,
      account_name_or_code: accountName,
      lat: 0,
      long: 0,
    });
  };

  return (
    <View>
      <Text style={styles.inputLabel}>Store Name *</Text>
      <TextInput
        style={[styles.input, errors.store_name && styles.inputError]}
        placeholder="Enter your store name"
        placeholderTextColor="grey"
        value={storeName}
        onChangeText={setStoreName}
      />
      {errors.store_name && <Text style={styles.errorText}>{errors.store_name}</Text>}

      <Text style={styles.inputLabel}>Business Address *</Text>
      <TextInput
        style={[styles.input, errors.business_address && styles.inputError, {height: 80, textAlignVertical: 'top'}]}
        placeholder="Enter your business address"
        placeholderTextColor="grey"
        value={businessAddress}
        onChangeText={setBusinessAddress}
        multiline
        numberOfLines={3}
      />
      {errors.business_address && <Text style={styles.errorText}>{errors.business_address}</Text>}

      <Text style={styles.inputLabel}>Business Type *</Text>
      <TouchableOpacity
        style={[styles.dropdownButton, errors.business_types && styles.inputError]}
        onPress={() => setShowBusinessTypeModal(true)}>
        <Text style={[styles.dropdownButtonText, selectedBusinessTypes.length === 0 && styles.dropdownPlaceholder]}>
          {selectedBusinessTypes.length > 0
            ? `${selectedBusinessTypes.length} selected`
            : 'Select business types'}
        </Text>
        <Ionicons name="chevron-down" size={20} color="grey" />
      </TouchableOpacity>
      {selectedBusinessTypes.length > 0 && (
        <View style={styles.multiSelectContainer}>
          {selectedBusinessTypes.map((type: any, index: number) => (
            <TouchableOpacity
              key={index}
              style={styles.multiSelectChip}
              onPress={() => toggleBusinessType(type)}>
              <Text style={styles.multiSelectChipText}>{type.name}</Text>
              <Ionicons name="close" size={14} color={COLOR.primary} />
            </TouchableOpacity>
          ))}
        </View>
      )}
      {errors.business_types && <Text style={styles.errorText}>{errors.business_types}</Text>}

      <Text style={styles.inputLabel}>Business Registration Number *</Text>
      <TextInput
        style={[styles.input, errors.trn_number && styles.inputError]}
        placeholder="Enter business registration number"
        placeholderTextColor="grey"
        value={trnNumber}
        onChangeText={setTrnNumber}
      />
      {errors.trn_number && <Text style={styles.errorText}>{errors.trn_number}</Text>}

      <Text style={styles.inputLabel}>Union Membership Number (Optional)</Text>
      <TextInput
        style={[styles.input, errors.trade_licencse_no && styles.inputError]}
        placeholder="Enter union membership number (optional)"
        placeholderTextColor="grey"
        value={tradeLicenseNo}
        onChangeText={setTradeLicenseNo}
      />
      {errors.trade_licencse_no && <Text style={styles.errorText}>{errors.trade_licencse_no}</Text>}

      <Text style={styles.inputLabel}>Select Bank *</Text>
      <TouchableOpacity
        style={[styles.dropdownButton, errors.settlement_bank && styles.inputError]}
        onPress={() => setShowBankModal(true)}>
        <Text style={[styles.dropdownButtonText, !selectedBankName && styles.dropdownPlaceholder]}>
          {loadingBanks ? 'Loading banks...' : (selectedBankName || 'Select your bank')}
        </Text>
        <Ionicons name="chevron-down" size={20} color="grey" />
      </TouchableOpacity>
      {errors.settlement_bank && <Text style={styles.errorText}>{errors.settlement_bank}</Text>}

      <Text style={styles.inputLabel}>Account Number *</Text>
      <TextInput
        style={[styles.input, errors.account_number && styles.inputError]}
        placeholder="Enter 10-digit account number"
        placeholderTextColor="grey"
        value={accountNumber}
        onChangeText={handleAccountNumberChange}
        keyboardType="numeric"
        maxLength={10}
      />
      {errors.account_number && <Text style={styles.errorText}>{errors.account_number}</Text>}

      <Text style={styles.inputLabel}>Account Name</Text>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <TextInput
          style={[
            styles.input,
            {flex: 1, backgroundColor: bankVerified ? '#f0fff0' : '#f5f5f5'},
            errors.account_name && styles.inputError
          ]}
          placeholder={validatingAccount ? 'Verifying...' : 'Account name will appear here'}
          placeholderTextColor="grey"
          value={accountName}
          editable={false}
        />
        {validatingAccount && (
          <ActivityIndicator style={{marginLeft: 10}} color={COLOR.primary} />
        )}
        {bankVerified && (
          <Ionicons name="checkmark-circle" size={24} color="#4CAF50" style={{marginLeft: 10}} />
        )}
      </View>
      {errors.account_name && <Text style={styles.errorText}>{errors.account_name}</Text>}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.nextButton, loading && styles.disabledButton]}
          onPress={handleNext}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.nextButtonText}>Continue</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Bank Selection Modal */}
      <Modal
        isVisible={showBankModal}
        onBackdropPress={() => setShowBankModal(false)}
        style={{margin: 0, justifyContent: 'flex-end'}}>
        <View style={{backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '70%'}}>
          <View style={{padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee'}}>
            <Text style={{fontSize: 18, fontWeight: 'bold', color: '#000'}}>Select Bank</Text>
          </View>
          <ScrollView style={{padding: 10}}>
            {banks.map((bank: any, index: number) => (
              <TouchableOpacity
                key={index}
                style={{padding: 15, borderBottomWidth: 1, borderBottomColor: '#f0f0f0'}}
                onPress={() => handleBankSelect(bank)}>
                <Text style={{fontSize: 15, color: '#000'}}>{bank.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Modal>

      {/* Business Type Selection Modal */}
      <Modal
        isVisible={showBusinessTypeModal}
        onBackdropPress={() => setShowBusinessTypeModal(false)}
        style={{margin: 0, justifyContent: 'flex-end'}}>
        <View style={{backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '70%'}}>
          <View style={{padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text style={{fontSize: 18, fontWeight: 'bold', color: '#000'}}>Select Business Types</Text>
            <TouchableOpacity onPress={() => setShowBusinessTypeModal(false)}>
              <Text style={{color: COLOR.primary, fontWeight: 'bold'}}>Done</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={{padding: 10}}>
            {businessTypes.map((type: any, index: number) => {
              const isSelected = selectedBusinessTypes.find((t: any) => t.name === type.name);
              return (
                <TouchableOpacity
                  key={index}
                  style={{
                    padding: 15,
                    borderBottomWidth: 1,
                    borderBottomColor: '#f0f0f0',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: isSelected ? COLOR.primary + '10' : '#fff',
                  }}
                  onPress={() => toggleBusinessType(type)}>
                  <Text style={{fontSize: 15, color: '#000'}}>{type.name}</Text>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={24} color={COLOR.primary} />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default Step2Business;
