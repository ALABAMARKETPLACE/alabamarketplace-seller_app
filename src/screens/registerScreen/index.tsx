import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import Step1Profile from './Step1Profile';
import Step2Business from './Step2Business';
import Step3SellerDetails from './Step3SellerDetails';
import Step4Documents from './Step4Documents';
import { POST } from '../../utils/apiCalls';
import API from '../../config/api';

const STEPS = [
  { title: 'Profile', description: 'Personal info' },
  { title: 'Business', description: 'Store details' },
  { title: 'Seller', description: 'Owner info' },
  { title: 'Documents', description: 'Upload docs' },
];

interface Step1Data {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  code: string;
  password: string;
  confirm_password: string;
}

interface Step2Data {
  store_name: string;
  business_address: string;
  business_location: string;
  trn_number: string;
  trade_licencse_no: string;
  business_types: string[];
  settlement_bank: string;
  account_number: string;
  account_name_or_code: string;
  lat?: number;
  long?: number;
}

interface Step3Data {
  seller_name: string;
  citizenship_country: string;
  birth_country: string;
  dob: string;
  id_type: string;
  issue_country: string;
  expiry_date: string;
}

interface Step4Data {
  id_proof: string;
  trn_upload: string;
}

interface FormData {
  step1Data: Partial<Step1Data>;
  step2Data: Partial<Step2Data>;
  step3Data: Partial<Step3Data>;
  step4Data: Partial<Step4Data>;
}

const RegisterScreen = () => {
  const navigation = useNavigation();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    step1Data: {},
    step2Data: {},
    step3Data: {},
    step4Data: {},
  });

  const goBack = () => {
    if (currentStep === 0) {
      navigation.goBack();
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const moveToNextStep = (stepKey: string, data: any) => {
    setFormData({ ...formData, [stepKey]: data });
    setCurrentStep(currentStep + 1);
  };

  const handleSubmit = async (step4Data: Partial<Step4Data>) => {
    setLoading(true);

    try {
      const { step1Data, step2Data, step3Data } = formData;

      const registrationData = {
        // Step 1 - Profile
        first_name: step1Data.first_name || '',
        last_name: step1Data.last_name || '',
        name: `${step1Data.first_name || ''} ${step1Data.last_name || ''}`,
        email: step1Data.email || '',
        code: step1Data.code || '',
        phone: step1Data.phone || '',
        password: step1Data.password || '',

        // Step 2 - Business
        store_name: step2Data.store_name || '',
        business_address: step2Data.business_address || '',
        business_location: step2Data.business_location || '',
        trn_number: step2Data.trn_number || '',
        trade_lisc_no: step2Data.trade_licencse_no || '',
        business_types: step2Data.business_types || [],
        settlement_bank: step2Data.settlement_bank || '',
        account_number: step2Data.account_number || '',
        account_name_or_code: step2Data.account_name_or_code || '',
        settlement_account_number: step2Data.account_number || '',
        settlement_account_name: step2Data.account_name_or_code || '',
        lat: step2Data.lat || 0,
        long: step2Data.long || 0,

        // Step 3 - Seller Details
        seller_name: step3Data.seller_name || '',
        seller_country: step3Data.citizenship_country || '',
        birth_country: step3Data.birth_country || '',
        dob: step3Data.dob || '',
        id_type: step3Data.id_type || '',
        id_issue_country: step3Data.issue_country || '',
        id_expiry_date: step3Data.expiry_date || '',

        // Step 4 - Documents
        id_proof: step4Data.id_proof || '',
        trn_upload: step4Data.trn_upload || '',

        // Defaults
        subscription_plan: 'standard',
        subscription_plan_name: 'Standard Seller',
        subscription_price: 0,
        subscription_boosts: 0,
        logo_upload: '',
        status: 'pending',
      };

      console.log('Registration payload:', registrationData);

      const response: any = await POST(
        API.CORPORATE_STORE_CREATE,
        registrationData,
      );

      if (response.status) {
        setSuccess(true);
      } else {
        Alert.alert(
          'Registration Failed',
          response.message || 'Something went wrong. Please try again.',
        );
      }
    } catch (error: any) {
      console.log('Registration error:', error);
      Alert.alert(
        'Registration Failed',
        error.message || 'Something went wrong. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {STEPS.map((step, index) => (
        <React.Fragment key={index}>
          <View style={styles.stepContainer}>
            <View
              style={[
                styles.stepDot,
                index <= currentStep && styles.stepDotActive,
                index < currentStep && styles.stepDotCompleted,
              ]}
            >
              {index < currentStep ? (
                <Ionicons name="checkmark" size={16} color="#fff" />
              ) : (
                <Text style={styles.stepNumber}>{index + 1}</Text>
              )}
            </View>
            <Text
              style={[
                styles.stepLabel,
                index <= currentStep && styles.stepLabelActive,
              ]}
            >
              {step.title}
            </Text>
          </View>
          {index < STEPS.length - 1 && (
            <View
              style={[
                styles.stepLine,
                index < currentStep && styles.stepLineActive,
              ]}
            />
          )}
        </React.Fragment>
      ))}
    </View>
  );

  const renderSuccessScreen = () => (
    <View style={styles.successContainer}>
      <View style={styles.successIcon}>
        <Ionicons name="checkmark-circle" size={100} color="#4CAF50" />
      </View>
      <Text style={styles.successTitle}>Registration Successful!</Text>
      <Text style={styles.successMessage}>
        Thank you for registering as a seller on Alaba Marketplace.{'\n\n'}
        Your application has been submitted and is under review. You will
        receive an email notification once your account is approved.{'\n\n'}
        This usually takes 1-2 business days.
      </Text>
      <TouchableOpacity
        style={[styles.nextButton, styles.successButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.nextButtonText}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <Step1Profile
            formData={formData.step1Data}
            onNext={(data: Partial<Step1Data>) =>
              moveToNextStep('step1Data', data)
            }
            onBack={goBack}
          />
        );
      case 1:
        return (
          <Step2Business
            formData={formData.step2Data}
            onNext={(data: Partial<Step2Data>) =>
              moveToNextStep('step2Data', data)
            }
            onBack={goBack}
          />
        );
      case 2:
        return (
          <Step3SellerDetails
            formData={formData.step3Data}
            onNext={(data: Partial<Step3Data>) =>
              moveToNextStep('step3Data', data)
            }
            onBack={goBack}
          />
        );
      case 3:
        return (
          <Step4Documents
            formData={formData.step4Data}
            allFormData={formData}
            onSubmit={handleSubmit}
            onBack={goBack}
            loading={loading}
          />
        );
      default:
        return null;
    }
  };

  if (success) {
    return (
      <View style={styles.container}>
        <StatusBar backgroundColor="#fff" barStyle="dark-content" />
        {renderSuccessScreen()}
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      enabled
    >
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={[
          styles.scrollView,
          styles.scrollViewContent,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        bounces={false}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.box}>
            <View style={styles.header}>
              <Text style={styles.title}>Create Seller Account</Text>
              <Text style={styles.subtitle}>
                {STEPS[currentStep].description}
              </Text>
            </View>

            {renderStepIndicator()}
            {renderCurrentStep()}

            <TouchableOpacity
              style={styles.loginLink}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.loginText}>Already have an account? </Text>
              <Text style={styles.loginTextBold}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;
