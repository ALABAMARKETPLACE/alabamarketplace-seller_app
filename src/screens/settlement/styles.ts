import {Platform, StyleSheet} from 'react-native';
import FONTS from '../../config/fonts';
import COLOR from '../../config/colors';

const styles = StyleSheet.create({
 
  filterBox: {
    borderColor: COLOR.grey3,
    borderWidth: 1,
    borderRadius: 5,
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginLeft: 10,
  },
  text1: {
    color: COLOR.black,
    fontFamily: FONTS.Bold,
    fontSize: 17,
  },
  text4: {
    fontFamily: FONTS.Medium,
    fontSize: 14,
    flex: 1,
    textAlign: 'center',
    padding: 10,
    color: '#000',
    marginBottom: 10,
  },
  loadingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
  },
});
export default styles;
