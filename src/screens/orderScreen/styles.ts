import {Platform, StyleSheet} from 'react-native';
import FONTS from '../../config/fonts';
import COLOR from '../../config/colors';

const styles = StyleSheet.create({
  searchBox: {
    flex: 1,
    borderColor: COLOR.grey4,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 5,
    backgroundColor: COLOR.white,
    borderRadius: 10,
  },
  filterBox: {
    flex: 1,
    borderColor: COLOR.grey4,
    borderWidth: 1,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLOR.white,
    paddingHorizontal: 5,
  },
  searchBoxInput: {
    flex: 1,
    padding: Platform.OS === 'ios' ? 12 : 7,
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    color: '#000',
  },
  profileHeaderBox: {
    flexDirection: 'column',
    alignItems: 'center',
    marginVertical: 30,
  },
  headerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  cleartext: {
    color: 'red',
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
  },
  loadingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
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
  steperBox: {
    flexDirection: 'row',
  },
  steperBox1: {
    height: 20,
    width: 20,
    borderRadius: 100,
    backgroundColor: '#23c474',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  steperItemInactive: {
    marginLeft: -10,
    paddingLeft: 30,
    paddingBottom: 30,
  },
  steperItem: {
    borderLeftWidth: 1,
    borderLeftColor: '#23c474',
    marginLeft: -10,
    paddingLeft: 30,
    paddingBottom: 30,
  },
  text5: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    marginTop: 5,
    color: 'grey',
  },
});
export default styles;
