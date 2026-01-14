import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import Modal from 'react-native-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DatePicker from 'react-native-date-picker';
import styles from './styles';
import COLOR from '../../config/colors';
import moment from 'moment';

interface Step3Props {
  formData: any;
  onNext: (data: any) => void;
  onBack: () => void;
}

const ID_TYPES = [
  {value: 'passport', label: 'Passport'},
  {value: 'national_id', label: 'National ID Card'},
  {value: 'drivers_license', label: "Driver's License"},
  {value: 'voters_card', label: "Voter's Card"},
];

const COUNTRIES = [
  {value: 'Nigeria', label: 'Nigeria'},
  {value: 'Ghana', label: 'Ghana'},
  {value: 'Kenya', label: 'Kenya'},
  {value: 'South Africa', label: 'South Africa'},
  {value: 'UAE', label: 'United Arab Emirates'},
  {value: 'USA', label: 'United States'},
  {value: 'UK', label: 'United Kingdom'},
  {value: 'Other', label: 'Other'},
];

const Step3SellerDetails: React.FC<Step3Props> = ({formData, onNext, onBack}) => {
  const [sellerName, setSellerName] = useState(formData.seller_name || '');
  const [citizenshipCountry, setCitizenshipCountry] = useState(formData.citizenship_country || '');
  const [birthCountry, setBirthCountry] = useState(formData.birth_country || '');
  const [dob, setDob] = useState<Date | null>(formData.dob ? new Date(formData.dob) : null);
  const [idType, setIdType] = useState(formData.id_type || '');
  const [issueCountry, setIssueCountry] = useState(formData.issue_country || '');
  const [expiryDate, setExpiryDate] = useState<Date | null>(formData.expiry_date ? new Date(formData.expiry_date) : null);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const [showIdTypeModal, setShowIdTypeModal] = useState(false);
  const [showCitizenshipModal, setShowCitizenshipModal] = useState(false);
  const [showBirthCountryModal, setShowBirthCountryModal] = useState(false);
  const [showIssueCountryModal, setShowIssueCountryModal] = useState(false);
  const [showDobPicker, setShowDobPicker] = useState(false);
  const [showExpiryPicker, setShowExpiryPicker] = useState(false);

  const validate = () => {
    const newErrors: any = {};

    if (!sellerName.trim()) {
      newErrors.seller_name = 'Seller name is required';
    }
    if (!citizenshipCountry) {
      newErrors.citizenship_country = 'Citizenship country is required';
    }
    if (!birthCountry) {
      newErrors.birth_country = 'Country of birth is required';
    }
    if (!dob) {
      newErrors.dob = 'Date of birth is required';
    }
    if (!idType) {
      newErrors.id_type = 'ID type is required';
    }
    if (!issueCountry) {
      newErrors.issue_country = 'ID issue country is required';
    }
    if (!expiryDate) {
      newErrors.expiry_date = 'ID expiry date is required';
    } else if (expiryDate < new Date()) {
      newErrors.expiry_date = 'ID has expired';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;

    onNext({
      seller_name: sellerName.trim(),
      citizenship_country: citizenshipCountry,
      birth_country: birthCountry,
      dob: dob ? moment(dob).format('YYYY-MM-DD') : null,
      id_type: idType,
      issue_country: issueCountry,
      expiry_date: expiryDate ? moment(expiryDate).format('YYYY-MM-DD') : null,
    });
  };

  const getIdTypeLabel = () => {
    const found = ID_TYPES.find(t => t.value === idType);
    return found ? found.label : '';
  };

  const renderCountryModal = (
    visible: boolean,
    onClose: () => void,
    onSelect: (country: string) => void,
    title: string
  ) => (
    <Modal
      isVisible={visible}
      onBackdropPress={onClose}
      style={{margin: 0, justifyContent: 'flex-end'}}>
      <View style={{backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '70%'}}>
        <View style={{padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee'}}>
          <Text style={{fontSize: 18, fontWeight: 'bold', color: '#000'}}>{title}</Text>
        </View>
        <ScrollView style={{padding: 10}}>
          {COUNTRIES.map((country, index) => (
            <TouchableOpacity
              key={index}
              style={{padding: 15, borderBottomWidth: 1, borderBottomColor: '#f0f0f0'}}
              onPress={() => {
                onSelect(country.value);
                onClose();
              }}>
              <Text style={{fontSize: 15, color: '#000'}}>{country.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );

  return (
    <View>
      <Text style={styles.inputLabel}>Seller/Owner Name *</Text>
      <TextInput
        style={[styles.input, errors.seller_name && styles.inputError]}
        placeholder="Enter seller/owner name"
        placeholderTextColor="grey"
        value={sellerName}
        onChangeText={setSellerName}
        autoCapitalize="words"
      />
      {errors.seller_name && <Text style={styles.errorText}>{errors.seller_name}</Text>}

      <Text style={styles.inputLabel}>Country of Citizenship *</Text>
      <TouchableOpacity
        style={[styles.dropdownButton, errors.citizenship_country && styles.inputError]}
        onPress={() => setShowCitizenshipModal(true)}>
        <Text style={[styles.dropdownButtonText, !citizenshipCountry && styles.dropdownPlaceholder]}>
          {citizenshipCountry || 'Select country'}
        </Text>
        <Ionicons name="chevron-down" size={20} color="grey" />
      </TouchableOpacity>
      {errors.citizenship_country && <Text style={styles.errorText}>{errors.citizenship_country}</Text>}

      <Text style={styles.inputLabel}>Country of Birth *</Text>
      <TouchableOpacity
        style={[styles.dropdownButton, errors.birth_country && styles.inputError]}
        onPress={() => setShowBirthCountryModal(true)}>
        <Text style={[styles.dropdownButtonText, !birthCountry && styles.dropdownPlaceholder]}>
          {birthCountry || 'Select country'}
        </Text>
        <Ionicons name="chevron-down" size={20} color="grey" />
      </TouchableOpacity>
      {errors.birth_country && <Text style={styles.errorText}>{errors.birth_country}</Text>}

      <Text style={styles.inputLabel}>Date of Birth *</Text>
      <TouchableOpacity
        style={[styles.datePickerButton, errors.dob && styles.inputError]}
        onPress={() => setShowDobPicker(true)}>
        <Text style={[styles.dropdownButtonText, !dob && styles.dropdownPlaceholder]}>
          {dob ? moment(dob).format('DD MMM YYYY') : 'Select date of birth'}
        </Text>
        <Ionicons name="calendar-outline" size={20} color="grey" />
      </TouchableOpacity>
      {errors.dob && <Text style={styles.errorText}>{errors.dob}</Text>}

      <Text style={styles.inputLabel}>ID Type *</Text>
      <TouchableOpacity
        style={[styles.dropdownButton, errors.id_type && styles.inputError]}
        onPress={() => setShowIdTypeModal(true)}>
        <Text style={[styles.dropdownButtonText, !idType && styles.dropdownPlaceholder]}>
          {getIdTypeLabel() || 'Select ID type'}
        </Text>
        <Ionicons name="chevron-down" size={20} color="grey" />
      </TouchableOpacity>
      {errors.id_type && <Text style={styles.errorText}>{errors.id_type}</Text>}

      <Text style={styles.inputLabel}>ID Issue Country *</Text>
      <TouchableOpacity
        style={[styles.dropdownButton, errors.issue_country && styles.inputError]}
        onPress={() => setShowIssueCountryModal(true)}>
        <Text style={[styles.dropdownButtonText, !issueCountry && styles.dropdownPlaceholder]}>
          {issueCountry || 'Select country'}
        </Text>
        <Ionicons name="chevron-down" size={20} color="grey" />
      </TouchableOpacity>
      {errors.issue_country && <Text style={styles.errorText}>{errors.issue_country}</Text>}

      <Text style={styles.inputLabel}>ID Expiry Date *</Text>
      <TouchableOpacity
        style={[styles.datePickerButton, errors.expiry_date && styles.inputError]}
        onPress={() => setShowExpiryPicker(true)}>
        <Text style={[styles.dropdownButtonText, !expiryDate && styles.dropdownPlaceholder]}>
          {expiryDate ? moment(expiryDate).format('DD MMM YYYY') : 'Select expiry date'}
        </Text>
        <Ionicons name="calendar-outline" size={20} color="grey" />
      </TouchableOpacity>
      {errors.expiry_date && <Text style={styles.errorText}>{errors.expiry_date}</Text>}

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

      {/* ID Type Modal */}
      <Modal
        isVisible={showIdTypeModal}
        onBackdropPress={() => setShowIdTypeModal(false)}
        style={{margin: 0, justifyContent: 'flex-end'}}>
        <View style={{backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20}}>
          <View style={{padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee'}}>
            <Text style={{fontSize: 18, fontWeight: 'bold', color: '#000'}}>Select ID Type</Text>
          </View>
          <ScrollView style={{padding: 10}}>
            {ID_TYPES.map((type, index) => (
              <TouchableOpacity
                key={index}
                style={{padding: 15, borderBottomWidth: 1, borderBottomColor: '#f0f0f0'}}
                onPress={() => {
                  setIdType(type.value);
                  setShowIdTypeModal(false);
                }}>
                <Text style={{fontSize: 15, color: '#000'}}>{type.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Modal>

      {/* Country Modals */}
      {renderCountryModal(
        showCitizenshipModal,
        () => setShowCitizenshipModal(false),
        setCitizenshipCountry,
        'Select Citizenship Country'
      )}
      {renderCountryModal(
        showBirthCountryModal,
        () => setShowBirthCountryModal(false),
        setBirthCountry,
        'Select Country of Birth'
      )}
      {renderCountryModal(
        showIssueCountryModal,
        () => setShowIssueCountryModal(false),
        setIssueCountry,
        'Select ID Issue Country'
      )}

      {/* Date Pickers */}
      <DatePicker
        modal
        open={showDobPicker}
        date={dob || new Date(2000, 0, 1)}
        mode="date"
        maximumDate={new Date()}
        onConfirm={(date) => {
          setShowDobPicker(false);
          setDob(date);
        }}
        onCancel={() => setShowDobPicker(false)}
      />

      <DatePicker
        modal
        open={showExpiryPicker}
        date={expiryDate || new Date()}
        mode="date"
        minimumDate={new Date()}
        onConfirm={(date) => {
          setShowExpiryPicker(false);
          setExpiryDate(date);
        }}
        onCancel={() => setShowExpiryPicker(false)}
      />
    </View>
  );
};

export default Step3SellerDetails;
