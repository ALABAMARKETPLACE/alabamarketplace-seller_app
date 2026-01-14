import {StyleSheet, Platform} from 'react-native';
import COLOR from '../../config/colors';
import Fonts from '../../config/fonts';

const styles = StyleSheet.create({
  ScrollView: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  box: {
    flex: 1,
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  footerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 10,
  },
  footerBtn: {
    borderWidth: 1,
    borderColor: COLOR.grey4,
    height: 60,
    width: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 100,
  },
  text1: {
    textAlign: 'center',
    fontSize: 30,
    fontFamily: Fonts.SemiBold,
    color: '#000',
    marginBottom: 10,
  },
  text2: {
    textAlign: 'center',
    fontSize: 15,
    fontFamily: Fonts.Medium,
    color: 'grey',
  },
  text3: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: Fonts.Medium,
    color: 'grey',
  },
  text4: {
    textAlign: 'center',
    fontSize: 15,
    fontFamily: Fonts.Medium,
    color: '#000',
  },
  text5: {
    textAlign: 'right',
    fontFamily: Fonts.Medium,
    fontSize: 15,
    marginVertical: 20,
    textDecorationLine: 'underline',
    color: '#000',
  },
  text6: {
    color: COLOR.primary,
    textAlign: 'right',
    margin: 20,
    fontFamily: Fonts.Medium,
    fontSize: 16,
  },
  text7: {
    fontFamily: Fonts.Medium,
    marginBottom: 10,
    textAlign: 'center',
    color: 'red',
    fontSize: 14,
    marginHorizontal: 5,
  },
  rowBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});

export default styles;
