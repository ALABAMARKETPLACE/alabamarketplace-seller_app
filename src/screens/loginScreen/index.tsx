import React, {useState} from 'react';
import {
  ScrollView,
  StatusBar,
  Text,
  View,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLOR from '../../config/colors';
import styles from './styles.ts';
import {CommonActions, useNavigation} from '@react-navigation/native';
import EmailLogin from './emailLogin';
// import PhoneLogin from './phoneLogin';
// import GoogleLogin from './googleLogin';

const LoginScreen = (props: any) => {
  const navigation: any = useNavigation();
  const [useEmail, setUseEmail] = useState(true);

  // const Skip = () => {
  //   navigation.dispatch(
  //     CommonActions.reset({
  //       index: 0,
  //       routes: [{name: 'home'}],
  //     }),
  //   );
  // };

  return (
    <KeyboardAvoidingView
      style={{flex: 1, backgroundColor: '#fff'}}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      enabled>
      <ScrollView
        contentContainerStyle={styles.ScrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />
        <View style={styles.box}>
          <Text style={styles.text1}>Sign In</Text>
          <Text style={styles.text2}>
            Please enter the following details to login
          </Text>
          <View style={{margin: 10}} />
          <EmailLogin />
          <View style={{margin: 10}} />
          {/* {useEmail ? <EmailLogin /> : <PhoneLogin />}
          <View style={{margin: 10}} />
          <Text style={styles.text3}>Or sign in with</Text>
          <View style={{margin: 10}} />
          <View style={styles.footerBox}>
            <TouchableOpacity
              style={styles.footerBtn}
              onPress={() => setUseEmail(!useEmail)}>
              {useEmail ? (
                <Ionicons name="phone-portrait" color={'#000'} size={25} />
              ) : (
                <Ionicons name="mail" color={'#000'} size={25} />
              )}
            </TouchableOpacity>
            <GoogleLogin />
          </View> */}
          <View style={{margin: 10}} />
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={() => navigation.navigate('register')}>
            <Text style={styles.text3}>Don't have an account? </Text>
            <Text style={[styles.text4, {color: COLOR.primary, fontWeight: '600'}]}>
              Register as Seller
            </Text>
          </TouchableOpacity>
          <View style={{margin: 20}} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
