import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Fonts from '../../config/fonts';
import COLOR from '../../config/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
function EmptyBox(props: any) {
  return (
    <View style={styles.EmptyBox}>
      {props?.icon ? (
        props?.icon
      ) : (
        <Ionicons name="library-sharp" color={COLOR.grey3} size={70} />
      )}
      {props?.title ? <Text style={styles.text2}>{props?.title}</Text> : null}
      {props?.desc ? (
        <Text style={styles.text2}>{props?.desc}</Text>
      ) : (
        <Text style={styles.text2}>
          Please start shopping at NEXTME and place orders
        </Text>
      )}

      {props?.showButton ? (
        <TouchableOpacity
          style={styles.btn}
          onPress={() => (props?.onPress ? props?.onPress() : null)}>
          <Text style={styles.btntext}>{props?.ButtonText}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
export default EmptyBox;
const styles = StyleSheet.create({
  EmptyBox: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text1: {
    fontFamily: Fonts.SemiBold,
    color: '#000',
    marginTop: 20,
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 20,
  },
  text2: {
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: Fonts.Medium,
    color: 'grey',
    fontSize: 14,
    width: '80%',
  },
  btn: {
    borderWidth: 1,
    borderColor: COLOR.primary,
    paddingHorizontal: 20,
    padding: 10,
    borderRadius: 6,
  },
  btntext: {
    fontFamily: Fonts.Medium,
    fontSize: 14,
    color: '#000',
  },
});
