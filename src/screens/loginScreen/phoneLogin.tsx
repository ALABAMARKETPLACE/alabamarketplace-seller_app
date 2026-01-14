import React, {useEffect, useState} from 'react';
import {Alert, Text, View} from 'react-native';
import {useNavigation, CommonActions} from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import {useDispatch} from 'react-redux';
import {validateAll} from 'indicative/validator';
import styles from './styles';

import Button from '../../components/button';
import Box from '../../components/inputBox/box';
import InputBox from '../../components/inputBox';
import OTPinput from '../../components/inputBox/otp';
import CountryPicker from '../../components/pickers/countryPicker';

import API from '../../config/api';
import {GET, POST} from '../../utils/apiCalls';
import {login} from '../../redux/slices/userSlice';
import Alerts from '../../components/alert';
import useDebounce from '../../utils/useDebounce';

const PhoneLogin = () => {
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [codePicker, setCodePicker] = useState<any>(false);
  const [verifyData, setVerifyData] = useState<any>(null);
  const [code, setCode] = useState('+971');
  const [phone, setPhone] = useState<any>(null);
  const [otp, setOTP] = useState<any>(null);
  const [alert, setAlert] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<any>({
    name: 'United Arab Emirates',
    dial_code: '+971',
    numLength: '9',
    code: 'AE',
  });
  const [phoneTaken, setPhoneTaken] = useState(false);
  const debouncePhone = useDebounce(phone, 300);

  const rules = {
    phone: `required|min:${selectedCountry?.numLength}`,
  };

  const messages = {
    required: (field: any) => `${field} is required`,
    'phone.required': 'Phone number is required.',
    'phone.min': 'Enter a valid number.',
  };

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged((user: any) => {
    });
    return subscriber;
  }, []);

  const sendOtp = async () => {
    try {
      let body = {
        phone,
        code,
      };
      if (phoneTaken)
        validateAll(body, rules, messages)
          .then(async success => {
            setIsLoading(true);
            const confirmation = await auth().signInWithPhoneNumber(
              `${code}${phone}`,
            );
            setVerifyData(confirmation);
            setIsLoading(false);
          })
          .catch(errors => {
            setIsLoading(false);
            console.log('err', errors);
            const formattedErrors: any = {};
            errors?.forEach(
              (error: any) => (formattedErrors[error?.field] = error?.message),
            );
            setErrors(formattedErrors);
          });
    } catch (err) {
      console.log('err', err);
      setIsLoading(false);
    }
  };

  const Verify = async (otp: any) => {
    try {
      setIsLoading(true);
      // const credential = auth.PhoneAuthProvider.credential(
      //   verifyData?.verificationId,
      //   otp,
      // );
      // let verify = await auth().signInWithCredential(credential);
      let verify: any = {user: ''};
      const token = await verify?.user?.getIdToken();
      let obj = {code: code, idToken: token};
      const url = API.LOGIN_PHONE;
      const loginRes: any = await POST(url, obj);
      if (loginRes.status) {
        dispatch(login(loginRes));
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{name: 'home'}],
          }),
        );
      } else {
        setAlert(true);
        setMessage('User not found!');
      }
      setIsLoading(false);
    } catch (err) {
      console.log(err);
      setAlert(true);
      setMessage(`Oops! The OTP verification failed.`);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkPhoneNumber();
  }, [debouncePhone]);

  const checkPhoneNumber = async () => {
    const url = API.USER_CHECK_PHONE + phone;
    if (phone?.length === Number(selectedCountry?.numLength)) {
      try {
        const response: any = await GET(url, null);
        if (response?.status) {
          setPhoneTaken(response?.data);
          setErrors({
            ...errors,
            phone: response?.data ? null : 'No user found with this number',
          });
        } else {
          setPhoneTaken(false);
          setErrors({phone: null});
        }
      } catch (err) {
        setPhoneTaken(false);
        setErrors({phone: null});
      }
    }
  };

  return (
    <View style={{marginVertical: 16}}>
      {verifyData?.verificationId ? (
        <View>
          <OTPinput
            label={'Enter OTP'}
            value={otp}
            type={'phone-pad'}
            onChangeText={(value: any) => setOTP(value)}
            error={errors['otp']}
            auto={(value: any) => Verify(value)}
            maxLength={6}
          />
        </View>
      ) : (
        <View style={[styles.rowBox]}>
          <Box
            label={'Code'}
            value={code}
            error={errors?.phone && ' '}
            boxStyle={{marginTop: 15, width: 100}}
            arrow={true}
            onFocus={() => setCodePicker(!codePicker)}
          />
          <InputBox
            maxLength={Number(selectedCountry?.numLength)}
            label={'Phone Number'}
            placeholder={''}
            type={'phone-pad'}
            value={phone}
            onChangeText={(value: any) => {
              if (errors.phone) {
                setErrors({phone: null});
              }
              setPhone(value);
            }}
            error={errors['phone']}
            autoFocus={true}
            boxStyle={{flex: 1, marginTop: 10}}
          />
        </View>
      )}
      <View style={{margin: 15}} />
      <Button
        text={verifyData?.verificationId ? 'Verify OTP' : 'Send OTP'}
        loading={isLoading}
        onPress={() => (verifyData?.verificationId ? Verify(otp) : sendOtp())}
      />
      {codePicker ? (
        <CountryPicker
          visible={codePicker}
          value={code}
          close={() => setCodePicker(false)}
          onChangeText={(value: any) => {
            setSelectedCountry(value);
            setCode(value?.dial_code);
          }}
        />
      ) : null}
      {alert ? (
        <Alerts
          visible={alert}
          close={() => setAlert(false)}
          submit={() => {
            setAlert(false);
          }}
          type={'error'}
          title={'Something went wrong...!'}
          desc={message}
          button={'Ok'}
        />
      ) : null}
    </View>
  );
};

export default PhoneLogin;
