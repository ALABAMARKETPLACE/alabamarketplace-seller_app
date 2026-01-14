import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import COLOR from '../../config/colors';
import Fonts from '../../config/fonts';
const Button = (props: any) => {
  return (
    <TouchableOpacity
      style={[styles?.Buttons, props?.styles]}
      onPress={() =>
        props?.loading ? null : props?.onPress ? props?.onPress() : null
      }>
      {props?.loading ? (
        <ActivityIndicator size="small" color={'#fff'} />
      ) : null}
      <Text style={styles?.txt1}>{props?.text}</Text>
    </TouchableOpacity>
  );
};

export default Button;
const styles = StyleSheet.create({
  Buttons: {
    backgroundColor: COLOR.primary,
    height: 55,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  txt1: {
    color: '#fff',
    fontFamily: Fonts.SemiBold,
    fontSize: 16,
  },
});
