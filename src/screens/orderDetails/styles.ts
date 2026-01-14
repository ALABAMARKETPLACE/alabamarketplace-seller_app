import FONTS from '../../config/fonts';
import COLOR from '../../config/colors';
import {Dimensions, Platform, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  contentContainer: {
    flexGrow: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  searchBox: {
    flex: 1,
    height: 40,
    borderColor: COLOR.grey3,
    borderWidth: 1,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  searchBoxInput: {
    flex: 1,
    padding: Platform.OS === 'ios' ? 12 : 7,
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    color: '#000',
  },
  image: {
    width: 90,
    height: 90,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    backgroundColor: COLOR.grey2,
    borderWidth: 1,
  },
  box1: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    backgroundColor: COLOR.white,
    borderRadius: 10,
  },
  box2: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: COLOR.white,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    justifyContent: 'space-between',
  },
  box3: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text1: {
    color: '#000',
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    textTransform: 'capitalize',
  },
  text2: {
    fontFamily: FONTS.Medium,
    color: 'grey',
    fontSize: 14,
  },
  text3: {
    fontFamily: FONTS.Medium,
    color: '#000',
    fontSize: 15,
  },
  text4: {
    fontFamily: FONTS.Medium,
    color: 'grey',
    lineHeight: 25,
  },
  text5: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    marginTop: 5,
    color: 'grey',
  },
  text6: {
    color: 'green',
    marginBottom: 10,
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    textTransform: 'capitalize',
  },
  text7: {
    fontFamily: FONTS.SemiBold,
    fontSize: 22,
    color: COLOR.black,
  },
  addressBox: {
    backgroundColor: COLOR.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  addressHeading: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionBox: {
    padding: 16,
    borderBottomColor: COLOR.grey1,
    borderBottomWidth: 7,
  },
  headingText: {
    fontFamily: FONTS.SemiBold,
    color: '#000',
    marginBottom: 10,
    fontSize: 17,
  },
  rowBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  line: {
    height: 1,
    backgroundColor: COLOR.grey1,
    marginBottom: 10,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    paddingVertical: 0,
    alignSelf: 'flex-end',
  },
  statustext: {
    textTransform: 'capitalize',
    fontFamily: FONTS.Regular,
    fontSize: 13,
  },
  ProductItem: {
    flexDirection: 'row',
    gap: 10,
    borderBottomColor: COLOR.grey1,
    borderBottomWidth: 1,
    paddingBottom: 10,
    marginBottom: 20,
  },
  ProductImage: {
    width: 50,
    height: 50,
    borderRadius: 5,
  },
  statusBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  BtnBox: {
    flexDirection: 'row',
    padding: 15,
    borderTopWidth: 1 / 2,
    borderTopColor: COLOR.grey4,
  },
  //ORDERITEMMODAL_STYLES----

  modalContainer: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  modalBox1: {
    backgroundColor: COLOR.white,
    padding: 20,
    maxHeight: Dimensions.get('screen').height / 1.5,
    borderTopRightRadius:16,
    borderTopLeftRadius:16,
    paddingTop:30
  },
  modalProduct: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 0.6,
    borderColor: COLOR.grey4,
  },
  modalProductImg: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  modalheader:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,

  },
  text8: {
    color: COLOR.primary,
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
  },
  modalProductBox1:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  proceedButton: {
    backgroundColor: COLOR.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  proceedButtonDisabled: {
    backgroundColor: COLOR.grey4,
  },
  proceedButtonText: {
    color: COLOR.white,
    fontSize: 16,
    fontWeight: '600',
  },
  textInput: {
    // padding: 10,
    fontSize:32,
    textAlign: 'center',
    fontFamily:FONTS.SemiBold,
  },
});

export default styles;
