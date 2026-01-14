import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from 'react-native';
import Fonts from '../../config/fonts';
import COLOR from '../../config/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
const InputBox = (props: any) => {
  const [showpas, setPhowpas] = useState(props?.secure);
  return (
    <View style={props?.boxStyle}>
      {props?.label ? <Text style={styles.label}>{props?.label}</Text> : null}
      <View style={styles.inputBox}>
        {props?.prefix ? props?.prefix : null}
        <TextInput
          textAlignVertical={props?.textAlignVertical}
          maxLength={props?.maxLength}
          placeholder={props?.placeholder}
          style={[styles.input, props.disable ? {color: 'grey'} : null]}
          placeholderTextColor={'grey'}
          secureTextEntry={showpas}
          value={props?.value}
          onChangeText={(value: any) =>
            props?.onChangeText ? props?.onChangeText(value) : null
          }
          autoFocus={props?.autoFocus}
          multiline={props?.rows ? true : false}
          numberOfLines={props?.rows ? props?.rows : 1}
          keyboardType={props?.type}
          onFocus={() => (props?.onFocus ? props?.onFocus() : null)}
          editable={props.disable ? false : true}
          selectTextOnFocus={props.disable ? false : true}
        />
        {props?.loading ? (
          <ActivityIndicator size={'small'} color={COLOR.primary} />
        ) : props?.secure ? (
          <TouchableOpacity onPress={() => setPhowpas(!showpas)}>
            <Ionicons
              name={!showpas ? 'eye-outline' : 'eye-off-outline'}
              color={'#000'}
              size={25}
            />
          </TouchableOpacity>
        ) : null}
        {props?.showClear ? (
          <TouchableOpacity onPress={() => props?.onClearText()}>
            <Ionicons name={'close-circle-outline'} color={'#000'} size={25} />
          </TouchableOpacity>
        ) : null}
      </View>
      {props.error ? <Text style={styles.error}>{props.error}</Text> : null}
    </View>
  );
};

export default InputBox;
const styles = StyleSheet.create({
  label: {
    fontFamily: Fonts.SemiBold,
    color: '#000',
    fontSize: 13,
    marginLeft: 5,
    marginBottom: 5,
    marginTop: 10,
  },
  inputBox: {
    // backgroundColor: COLOR.grey1,
    borderRadius: 8,
    borderColor: COLOR.grey4,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
  },
  input: {
    flex: 1,
    padding: Platform.OS === 'ios' ? 13 : 10,
    fontFamily: Fonts.Medium,
    fontSize: 16,
    color: '#000',
  },
  error: {
    color: 'red',
    fontFamily: Fonts.Medium,
    fontSize: 14,
    marginTop: 2,
  },
});
