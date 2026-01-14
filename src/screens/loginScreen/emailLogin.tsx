import React, {useEffect, useState} from 'react';
import {Text, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {CommonActions, useNavigation} from '@react-navigation/native';
import messaging from '@react-native-firebase/messaging';
import styles from './styles';

import {POST} from '../../utils/apiCalls';
import API from '../../config/api';
import {login} from '../../redux/slices/userSlice';
import InputBox from '../../components/inputBox';
import Button from '../../components/button';
import {validateAll} from 'indicative/validator';

const rules = {
  email: 'required',
  password: 'required',
};
const messages = {
  required: (field: any) => `${field} is required`,
  email: 'Please enter a valid email address.',
  'email.required': 'Email is required.',
  'password.required': 'Password is required.',
};

const EmailLogin = (props: any) => {
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [error, setError] = useState<any>(null);
  const [email, setEmail] = useState<any>(null);
  const [password, setPassword] = useState<any>(null);
  const [fcmtoken, setFcmtoken] = useState<any>(null);

  useEffect(() => {
    FireBaseAuth();
  }, []);

  const FireBaseAuth = async () => {
    try {
      const token = await messaging().getToken();
      setFcmtoken(token);
    } catch (err) {
      console.log(err);
    }
  };

  const LoginEmail = async () => {
    try {
      const body = {
        email: email?.trim(),
        password: password,
        seller_fcmtoken: fcmtoken,
        fcmtoken: fcmtoken,
      };

      validateAll(body, rules, messages)
        .then(async () => {
          setErrors({});
          setError(null);
          setIsLoading(true);

          const loginRes: any = await POST(API.LOGIN_EMAIL, body);

          if (loginRes?.status) {
            const userRole = loginRes?.data?.role;
            const storeId = loginRes?.data?.store_id;

            // Check if user is seller or admin
            if (userRole === 'seller' || userRole === 'admin') {
              // For sellers, verify they have a store_id
              if (userRole === 'seller' && !storeId) {
                setIsLoading(false);
                setError('Your seller account is not properly configured. Please contact support.');
                return;
              }

              // Store login data in Redux
              dispatch(login(loginRes));
              setIsLoading(false);

              // Navigate to home
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{name: 'home'}],
                }),
              );
            } else {
              setIsLoading(false);
              setError('This app is for sellers only. Please use the customer app.');
            }
          } else {
            setIsLoading(false);
            setError(loginRes?.message || 'Login failed. Please try again.');
          }
        })
        .catch((validationErrors: any) => {
          setIsLoading(false);
          const formattedErrors: any = {};
          validationErrors.forEach(
            (err: any) => (formattedErrors[err.field] = err.message),
          );
          setErrors(formattedErrors);
        });
    } catch (err) {
      setIsLoading(false);
      setError('Something went wrong. Please try again.');
      console.log('Login error:', err);
    }
  };

  return (
    <View style={{marginVertical: 16}}>
      <InputBox
        label={'Email'}
        placeholder={'example@gmail.com'}
        type={''}
        onChangeText={(value: any) => setEmail(value)}
        error={errors['email']}
      />
      <View style={{margin: 5}} />
      <InputBox
        label={'Password'}
        placeholder={'**************'}
        secure={true}
        value={null}
        onChangeText={(value: any) => setPassword(value)}
        error={errors['password']}
      />
      {/* <TouchableOpacity onPress={() => navigation.navigate('forgot')}>
        <Text style={styles.text5}>Forgot Password?</Text>
      </TouchableOpacity> */}
      <View style={{margin: 10}} />
      {error ? <Text style={styles.text7}>Login Failed {error}</Text> : null}
      <Button
        text={'Sign In'}
        loading={isLoading}
        onPress={() => LoginEmail()}
      />
    </View>
  );
};

export default EmailLogin;
