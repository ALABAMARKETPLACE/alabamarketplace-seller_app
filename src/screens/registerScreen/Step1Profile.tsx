import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import styles from './styles';
import {POST} from '../../utils/apiCalls';
import API from '../../config/api';
import COLOR from '../../config/colors';

interface Step1Props {
  formData: any;
  onNext: (data: any) => void;
  onBack: () => void;
}

const Step1Profile: React.FC<Step1Props> = ({formData, onNext, onBack}) => {
  const [firstName, setFirstName] = useState(formData.first_name || '');
  const [lastName, setLastName] = useState(formData.last_name || '');
  const [email, setEmail] = useState(formData.email || '');
  const [phone, setPhone] = useState(formData.phone || '');
  const [countryCode, setCountryCode] = useState(formData.code || '+234');
  const [password, setPassword] = useState(formData.password || '');
  const [confirmPassword, setConfirmPassword] = useState(formData.confirm_password || '');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const newErrors: any = {};

    if (!firstName.trim()) {
      newErrors.first_name = 'First name is required';
    }
    if (!lastName.trim()) {
      newErrors.last_name = 'Last name is required';
    }
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phone.length < 7 || phone.length > 16) {
      newErrors.phone = 'Phone number is invalid';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    if (!confirmPassword) {
      newErrors.confirm_password = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const checkEmailAndPhone = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      // Check if email/phone already exists
      const response: any = await POST(API.USER_CHECK_IFEXIS, {
        email: email.trim(),
        phone: phone.trim(),
      });

      if (response.status) {
        // Email and phone are available, proceed to next step
        onNext({
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          code: countryCode,
          password: password,
          confirm_password: confirmPassword,
        });
      } else {
        // Show specific error
        if (response.type === 'phone') {
          setErrors({phone: 'This phone number is already registered'});
        } else if (response.type === 'email') {
          setErrors({email: 'This email is already registered'});
        } else {
          Alert.alert('Error', response.message || 'This information is already registered');
        }
      }
    } catch (error: any) {
      console.log('Check exists error:', error);
      // If API doesn't exist yet, just proceed
      onNext({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        code: countryCode,
        password: password,
        confirm_password: confirmPassword,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <View style={styles.row}>
        <View style={styles.halfInput}>
          <Text style={styles.inputLabel}>First Name *</Text>
          <TextInput
            style={[styles.input, errors.first_name && styles.inputError]}
            placeholder="Enter first name"
            placeholderTextColor="grey"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
          />
          {errors.first_name && (
            <Text style={styles.errorText}>{errors.first_name}</Text>
          )}
        </View>
        <View style={styles.halfInput}>
          <Text style={styles.inputLabel}>Last Name *</Text>
          <TextInput
            style={[styles.input, errors.last_name && styles.inputError]}
            placeholder="Enter last name"
            placeholderTextColor="grey"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
          />
          {errors.last_name && (
            <Text style={styles.errorText}>{errors.last_name}</Text>
          )}
        </View>
      </View>

      <Text style={styles.inputLabel}>Email *</Text>
      <TextInput
        style={[styles.input, errors.email && styles.inputError]}
        placeholder="example@gmail.com"
        placeholderTextColor="grey"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

      <Text style={styles.inputLabel}>Phone Number *</Text>
      <View style={styles.phoneInputContainer}>
        <View style={styles.countryCode}>
          <TextInput
            style={styles.input}
            placeholder="+234"
            placeholderTextColor="grey"
            value={countryCode}
            onChangeText={setCountryCode}
            keyboardType="phone-pad"
          />
        </View>
        <View style={styles.phoneNumber}>
          <TextInput
            style={[styles.input, errors.phone && styles.inputError]}
            placeholder="Enter phone number"
            placeholderTextColor="grey"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>
      </View>
      {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}

      <Text style={styles.inputLabel}>Password *</Text>
      <TextInput
        style={[styles.input, errors.password && styles.inputError]}
        placeholder="Enter password (min 8 characters)"
        placeholderTextColor="grey"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {errors.password && (
        <Text style={styles.errorText}>{errors.password}</Text>
      )}

      <Text style={styles.inputLabel}>Confirm Password *</Text>
      <TextInput
        style={[styles.input, errors.confirm_password && styles.inputError]}
        placeholder="Confirm your password"
        placeholderTextColor="grey"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />
      {errors.confirm_password && (
        <Text style={styles.errorText}>{errors.confirm_password}</Text>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.nextButton, loading && styles.disabledButton]}
          onPress={checkEmailAndPhone}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.nextButtonText}>Continue</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Step1Profile;
