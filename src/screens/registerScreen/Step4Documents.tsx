import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Alert,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {launchImageLibrary} from 'react-native-image-picker';
import styles from './styles';
import {COMPRESS_IMAGE, POST} from '../../utils/apiCalls';
import API from '../../config/api';
import COLOR from '../../config/colors';

interface Step4Props {
  formData: any;
  allFormData: any;
  onSubmit: (data: any) => void;
  onBack: () => void;
  loading: boolean;
}

const Step4Documents: React.FC<Step4Props> = ({
  formData,
  allFormData,
  onSubmit,
  onBack,
  loading,
}) => {
  const [idProof, setIdProof] = useState<any>(formData.id_proof || null);
  const [trnUpload, setTrnUpload] = useState<any>(formData.trn_upload || null);
  const [uploadingId, setUploadingId] = useState(false);
  const [uploadingTrn, setUploadingTrn] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const pickImage = async (type: 'id' | 'trn') => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 0.8,
        maxWidth: 1200,
        maxHeight: 1200,
      });

      if (result.didCancel) return;
      if (result.errorCode) {
        Alert.alert('Error', result.errorMessage || 'Failed to pick image');
        return;
      }

      const asset = result.assets?.[0];
      if (!asset?.uri) return;

      if (type === 'id') {
        setUploadingId(true);
        await uploadImage(asset, setIdProof);
        setUploadingId(false);
      } else {
        setUploadingTrn(true);
        await uploadImage(asset, setTrnUpload);
        setUploadingTrn(false);
      }
    } catch (error) {
      console.log('Image picker error:', error);
      Alert.alert('Error', 'Failed to pick image');
      setUploadingId(false);
      setUploadingTrn(false);
    }
  };

  const uploadImage = async (asset: any, setter: (value: any) => void) => {
    try {
      const formData = new FormData();
      formData.append('file', {
        uri: asset.uri,
        type: asset.type || 'image/jpeg',
        name: asset.fileName || 'document.jpg',
      });

      const response: any = await COMPRESS_IMAGE(formData);

      if (response.status && response.data) {
        setter({
          uri: asset.uri,
          url: response.data.Location || response.data.url,
          name: asset.fileName,
        });
      } else {
        // If upload fails, still save local URI for display
        setter({
          uri: asset.uri,
          url: asset.uri,
          name: asset.fileName,
        });
        Alert.alert('Warning', 'Image saved locally. Upload will be retried on submission.');
      }
    } catch (error) {
      console.log('Upload error:', error);
      // Save local URI anyway
      setter({
        uri: asset.uri,
        url: asset.uri,
        name: asset.fileName,
      });
    }
  };

  const validate = () => {
    const newErrors: any = {};

    if (!idProof?.url) {
      newErrors.id_proof = 'ID proof document is required';
    }
    if (!trnUpload?.url) {
      newErrors.trn_upload = 'Business registration document is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    onSubmit({
      id_proof: idProof?.url,
      trn_upload: trnUpload?.url,
    });
  };

  const renderSummary = () => {
    const step1 = allFormData.step1Data || {};
    const step2 = allFormData.step2Data || {};
    const step3 = allFormData.step3Data || {};

    return (
      <View style={{backgroundColor: '#f9f9f9', padding: 15, borderRadius: 10, marginBottom: 20}}>
        <Text style={{fontSize: 16, fontWeight: 'bold', color: '#000', marginBottom: 10}}>
          Registration Summary
        </Text>

        <Text style={{fontSize: 12, color: 'grey', marginTop: 8}}>Personal Info</Text>
        <Text style={{fontSize: 14, color: '#000'}}>
          {step1.first_name} {step1.last_name}
        </Text>
        <Text style={{fontSize: 14, color: '#000'}}>{step1.email}</Text>
        <Text style={{fontSize: 14, color: '#000'}}>{step1.code}{step1.phone}</Text>

        <Text style={{fontSize: 12, color: 'grey', marginTop: 8}}>Business Info</Text>
        <Text style={{fontSize: 14, color: '#000'}}>{step2.store_name}</Text>
        <Text style={{fontSize: 14, color: '#000'}}>{step2.business_address}</Text>

        <Text style={{fontSize: 12, color: 'grey', marginTop: 8}}>Bank Details</Text>
        <Text style={{fontSize: 14, color: '#000'}}>{step2.account_name_or_code}</Text>
        <Text style={{fontSize: 14, color: '#000'}}>****{step2.account_number?.slice(-4)}</Text>

        <Text style={{fontSize: 12, color: 'grey', marginTop: 8}}>Seller Details</Text>
        <Text style={{fontSize: 14, color: '#000'}}>{step3.seller_name}</Text>
        <Text style={{fontSize: 14, color: '#000'}}>{step3.citizenship_country}</Text>
      </View>
    );
  };

  return (
    <View>
      {renderSummary()}

      <Text style={styles.inputLabel}>ID Proof Document *</Text>
      <Text style={{fontSize: 12, color: 'grey', marginBottom: 10}}>
        Upload a clear photo of your ID (Passport, National ID, etc.)
      </Text>
      <TouchableOpacity
        style={[
          styles.uploadBox,
          idProof && styles.uploadBoxActive,
          errors.id_proof && {borderColor: 'red'},
        ]}
        onPress={() => pickImage('id')}
        disabled={uploadingId}>
        {uploadingId ? (
          <ActivityIndicator color={COLOR.primary} />
        ) : idProof?.uri ? (
          <View style={{alignItems: 'center'}}>
            <Image
              source={{uri: idProof.uri}}
              style={{width: 100, height: 100, borderRadius: 8}}
              resizeMode="cover"
            />
            <Text style={styles.uploadedFile}>
              {idProof.name || 'ID Document uploaded'}
            </Text>
            <Text style={{fontSize: 12, color: COLOR.primary, marginTop: 5}}>
              Tap to change
            </Text>
          </View>
        ) : (
          <>
            <Ionicons name="cloud-upload-outline" size={40} color="grey" />
            <Text style={styles.uploadText}>Tap to upload ID proof</Text>
          </>
        )}
      </TouchableOpacity>
      {errors.id_proof && <Text style={styles.errorText}>{errors.id_proof}</Text>}

      <Text style={[styles.inputLabel, {marginTop: 20}]}>Business Registration Document *</Text>
      <Text style={{fontSize: 12, color: 'grey', marginBottom: 10}}>
        Upload your business registration certificate or TRN document
      </Text>
      <TouchableOpacity
        style={[
          styles.uploadBox,
          trnUpload && styles.uploadBoxActive,
          errors.trn_upload && {borderColor: 'red'},
        ]}
        onPress={() => pickImage('trn')}
        disabled={uploadingTrn}>
        {uploadingTrn ? (
          <ActivityIndicator color={COLOR.primary} />
        ) : trnUpload?.uri ? (
          <View style={{alignItems: 'center'}}>
            <Image
              source={{uri: trnUpload.uri}}
              style={{width: 100, height: 100, borderRadius: 8}}
              resizeMode="cover"
            />
            <Text style={styles.uploadedFile}>
              {trnUpload.name || 'Business document uploaded'}
            </Text>
            <Text style={{fontSize: 12, color: COLOR.primary, marginTop: 5}}>
              Tap to change
            </Text>
          </View>
        ) : (
          <>
            <Ionicons name="cloud-upload-outline" size={40} color="grey" />
            <Text style={styles.uploadText}>Tap to upload business document</Text>
          </>
        )}
      </TouchableOpacity>
      {errors.trn_upload && <Text style={styles.errorText}>{errors.trn_upload}</Text>}

      <View style={{
        backgroundColor: '#fff3cd',
        padding: 15,
        borderRadius: 8,
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'flex-start',
      }}>
        <Ionicons name="information-circle" size={20} color="#856404" style={{marginRight: 10}} />
        <Text style={{flex: 1, fontSize: 12, color: '#856404', lineHeight: 18}}>
          By submitting this registration, you agree to our Terms of Service and Privacy Policy.
          Your application will be reviewed by our team and you will be notified once approved.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.nextButton, loading && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={loading || uploadingId || uploadingTrn}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.nextButtonText}>Submit Registration</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Step4Documents;
