import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import Fonts from '../../config/fonts';
import COLOR from '../../config/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
const OTPinput = (props: any) => {
  return (
    <View style={props?.boxStyle}>
      {props?.label ? <Text style={styles.label}>{props?.label}</Text> : null}
      <View style={styles.inputBox}>
        {props?.prefix ? props?.prefix : null}
        <TextInput
          placeholder={props?.placeholder}
          style={[styles.input, props.disable ? {color: 'grey'} : null]}
          placeholderTextColor={'grey'}
          value={props?.value}
          onChangeText={(value: any) =>
            props?.onChangeText ? props?.onChangeText(value) : null
          }
          maxLength={props?.maxLength}
          autoFocus={true}
          keyboardType={'number-pad'}
          autoComplete="sms-otp"
          textContentType="oneTimeCode"
        />
        {props?.value?.length ? (
          <TouchableOpacity onPress={() => props?.onChangeText(null)}>
            <Ionicons name={'close-circle-outline'} color={'red'} size={25} />
          </TouchableOpacity>
        ) : null}
      </View>
      {props.error ? <Text style={styles.error}>{props.error}</Text> : null}
    </View>
  );
};

export default OTPinput;
const styles = StyleSheet.create({
  label: {
    fontFamily: Fonts.SemiBold,
    color: '#000',
    fontSize: 13,
    marginLeft: 5,
    marginBottom: 5,
    marginTop: 5,
  },
  inputBox: {
    backgroundColor: COLOR.grey1,
    borderRadius: 10,
    borderColor: COLOR.grey4,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
  },
  input: {
    flex: 1,
    padding: 10,
    fontFamily: Fonts.Bold,
    fontSize: 20,
    color: '#000',
    letterSpacing: 15,
  },
  error: {
    color: 'red',
    fontFamily: Fonts.Medium,
    fontSize: 14,
    marginTop: 2,
  },
});
