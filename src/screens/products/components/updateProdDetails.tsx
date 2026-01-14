import {
  View,
  Text,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import styles from '../styles';
import API from '../../../config/api';
import Button from '../../../components/button';
import {validateAll} from 'indicative/validator';
import {GET, PUT} from '../../../utils/apiCalls';
import React, {useEffect, useState} from 'react';
import Box from '../../../components/inputBox/box';
import InputBox from '../../../components/inputBox';
import FilterPicker from '../components/filterPicker';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const UpdateProdDetails = (props: any) => {
  const navigation: any = useNavigation();
  const Settings: any = useSelector((item: any) => item?.Settings?.Settings);
  const {id} = props?.route?.params;
  const [unit, setUnit] = useState<any>();
  const [picker, setpicker] = useState(false);
  const [status, setprodStatus] = useState('');
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [bulk_order, setbulkOrder] = useState('');
  const [pickerType, setPickerType] = useState('');
  const [retail_rate, setretailRate] = useState<any>();
  const [prodDetails, setProdsDetails] = useState<any>({});
  const [purchase_rate, setpurchaseRate] = useState<any>();

  useEffect(() => {
    getProdDetails();
  }, []);

  const rules = {
    purchase_rate: 'required',
    retail_rate: 'required',
    status: 'required',
    unit: 'required',
  };

  const messages = {
    required: (field: any) => `${field} is required`,
    'purchase_rate.required': 'Purchase rate is required.',
    'retail_rate.required': 'Retail rate is required.',
    'status.required': 'Product Status is required',
    'unit.required': 'Units is required.',
  };

  const getProdDetails = async () => {
    const url = API.PRODUCTS_GETONE_STORE + id;
    try {
      const response: any = await GET(url, null);
      if (response?.status) {
        setProdsDetails(response?.data);
        setpurchaseRate(response?.data?.purchase_rate);
        setretailRate(response?.data?.retail_rate);
        setprodStatus(response?.data?.status ? 'available' : 'not_available');
        setbulkOrder(response?.data?.bulk_order ? 'accept' : 'not_accept');
        setUnit(response?.data?.unit);
      } else {
        console.log('error');
      }
    } catch (err) {
      console.log('something went wrong');
    }
  };

  const Submit = async () => {
    const url = API.PRODUCTS_UPDATE + id;
    setLoading(true);
    try {
      let payload = {
        bulk_order: bulk_order === 'accept' ? true : false,
        status: status === 'available' ? true : false,
        retail_rate,
        purchase_rate,
        unit,
      };
      setErrors({});
      validateAll(payload, rules, messages)
        .then(async success => {
          const response: any = await PUT(url, payload);
          if (response?.status) {
            getProdDetails();
            navigation.goBack();
          } else {
            throw new Error(response?.message);
          }
        })
        .catch(errors => {
          const formattedErrors: any = {};
          errors.forEach(
            (error: any) => (formattedErrors[error.field] = error.message),
          );
          setErrors(formattedErrors);
          setLoading(false);
        });
      return;
    } catch (err: any) {
      console.log('something went wrong');
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 450);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{flex: 1}}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
      <ScrollView style={styles.ScrollView}>
        <View style={{flex: 1, padding: 5}}>
          <Text style={styles.text1}>{`Update Details ${
            prodDetails?.name ? ' - ' + prodDetails?.name : ''
          } ${
            prodDetails?.unit ? ` (${prodDetails?.unit} units) ` : ''
          }`}</Text>
          <View style={{margin: 15}} />
          <Text style={styles.text2}>
            {`Product SKU : `}
            <Text style={styles.text3} children={prodDetails?.sku} />
          </Text>
          <View style={{margin: 5}} />
          <Text style={styles.text2}>
            {`Barcode : `}
            <Text style={styles.text3} children={prodDetails?.bar_code} />
          </Text>
          <View style={{margin: 5}} />
          <InputBox
            label={`Purchase Price (${Settings?.currency})`}
            placeholder={'Purchase Price'}
            type={'phone-pad'}
            value={purchase_rate?.toString()}
            onChangeText={(val: any) => setpurchaseRate(val)}
            error={errors['purchase_rate']}
          />
          <InputBox
            label={'Unit'}
            placeholder={'unit'}
            type={'phone-pad'}
            value={unit?.toString()}
            onChangeText={(val: any) => setUnit(val)}
            error={errors['unit']}
          />
          <View>
            <InputBox
              label={`Retail Price (${Settings?.currency})`}
              placeholder={'Retail Price'}
              type={'phone-pad'}
              value={retail_rate?.toString()}
              onChangeText={(val: any) => setretailRate(val)}
              error={errors['retail_rate']}
            />
          </View>
          <View
            style={{flex: 1, marginTop: 10}}
            children={
              <Box
                label={'Product Status'}
                value={status === 'available' ? 'Available' : 'Not Available'}
                error={errors['status']}
                arrow={true}
                onFocus={() => {
                  setPickerType('status');
                  setpicker(true);
                }}
              />
            }
          />
          <View
            style={{flex: 1, marginTop: 10}}
            children={
              <Box
                label={'Accept bulk orders'}
                value={bulk_order === 'accept' ? 'Accept' : 'Not Accept'}
                error={errors['bulk_order']}
                arrow={true}
                onFocus={() => {
                  setPickerType('bulk_order');
                  setpicker(true);
                }}
              />
            }
          />
          <View style={{margin: 10}} />
          <Button text={'Submit'} loading={loading} onPress={() => Submit()} />
          <View style={{margin: 10}} />
        </View>
        {picker && picker ? (
          <FilterPicker
            type={pickerType}
            onSelect={(val: any) => {
              pickerType === 'status'
                ? setprodStatus(val?.value)
                : setbulkOrder(val?.value);
              setpicker(false);
            }}
            open={picker}
            close={() => setpicker(false)}
          />
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default UpdateProdDetails;
