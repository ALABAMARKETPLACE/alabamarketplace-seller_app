import {StyleSheet} from 'react-native';
import FONTS from '../../config/fonts';
import COLOR from '../../config/colors';
const styles = StyleSheet.create({
  container: {padding: 10, paddingBottom: 0, flexGrow: 1},
  Box1: {
    overflow: 'hidden',
    borderColor: COLOR.grey2,
    backgroundColor: COLOR.white,
  },
  Cards: {
    flexDirection: 'row',
  },
  Cards3: {
    flex: 1,
    padding: 10,
    margin: 5,
    borderRadius: 15,
    backgroundColor: COLOR.grey1,
    shadowColor: COLOR.grey9,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  Box2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  CardDivider: {
    borderTopColor: '#e0e0e0',
    borderTopWidth: 1,
    marginHorizontal: -10,
    marginVertical: 5,
  },
  CardTxt: {
    fontSize: 16,
    color: '#ff7f50',
    fontFamily: FONTS.Bold,
  },
  HeadingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 5,
    borderBottomColor: COLOR.grey2,
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  badge: {
    backgroundColor: '#FF7066',
    height: 25,
    width: 25,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgetext: {
    fontSize: 12,
    fontFamily: FONTS.SemiBold,
    color: '#fff',
  },
  rowBox: {
    flexDirection: 'row',
  },
  text1: {
    color: '#000',
    fontFamily: FONTS.SemiBold,
    fontSize: 16,
  },
  text2: {
    fontSize: 13,
    color: COLOR.primary,
    fontFamily: FONTS.SemiBold,
  },
  text3: {
    fontSize: 23,
    color: COLOR.black,
    fontFamily: FONTS.SemiBold,
  },
  text4: {
    fontSize: 15,
    color: COLOR.primary,
    fontFamily: FONTS.Bold,
  },
  text5: {
    color: '#fff',
    fontFamily: FONTS.SemiBold,
    fontSize: 20,
  },
  text6: {
    fontSize: 25,
    color: '#333',
    fontFamily: FONTS.SemiBold,
  },
  text7: {
    fontSize: 13,
    color: '#333',
    fontFamily: FONTS.Bold,
  },
});

export default styles;
