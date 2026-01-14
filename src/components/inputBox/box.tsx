import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import Fonts from '../../config/fonts';
import COLOR from '../../config/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
const Box = (props: any) => {
  return (
    <TouchableOpacity
      style={props?.boxStyle}
      onPress={() => (props?.onFocus ? props?.onFocus() : null)}>
      {props?.label ? <Text style={styles.label}>{props?.label}</Text> : null}
      <View style={styles.inputBox}>
        {props?.prefix ? props?.prefix : null}
        <View style={styles.input}>
          <Text style={styles.text} numberOfLines={1}>
            {props?.value}
          </Text>
        </View>
        {props?.arrow ? (
          <Ionicons name={'chevron-down'} color={'#000'} size={20} />
        ) : null}
      </View>
      {props.error ? <Text style={styles.error}>{props.error}</Text> : null}
    </TouchableOpacity>
  );
};

export default Box;
const styles = StyleSheet.create({
  label: {
    fontFamily: Fonts.SemiBold,
    color: '#000',
    fontSize: 14,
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
    padding: 2,
  },
  text: {
    fontFamily: Fonts.Medium,
    fontSize: 15,
    color: '#000',
  },
  input: {
    flex: 1,
    padding: 10,
  },
  error: {
    color: 'red',
    fontFamily: Fonts.Medium,
  },
});
