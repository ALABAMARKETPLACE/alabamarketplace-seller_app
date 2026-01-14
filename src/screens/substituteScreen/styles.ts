import {Dimensions, StyleSheet} from 'react-native';
import COLOR from '../../config/colors';
import FONTS from '../../config/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.white,
  },
  bottomBar: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomBarTitle: {
    fontFamily: FONTS.SemiBold,
    fontSize: 16,
    color: COLOR.primary,
  },
  bottomBarBox1: {
    flexDirection: 'row',
    gap: 10,
  },
  txt1:{
    color: COLOR.grey5,
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
  },
  //-----ITEMMODAL-----
  modalContainer: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  modalBox1: {
    backgroundColor: COLOR.white,
    maxHeight: Dimensions.get('screen').height / 2,
  },
  modalContent: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 10,
    maxHeight:Dimensions.get('screen').height/2,
  },
  header: {
    fontSize: 24,
    fontFamily: FONTS.SemiBold,
    marginBottom: 20,
    color: '#333',
  },
  itemContainer: {
    flexDirection: 'row',
    // padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 16,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: COLOR.grey4,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontFamily: FONTS.SemiBold,
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginVertical: 4,
    fontFamily: FONTS.Medium,
  },
  price: {
    fontSize: 16,
    fontFamily: FONTS.Medium,
    color: '#2e7d32',
  },
  deleteButton: {
    backgroundColor: COLOR.grey3,
    width: 40,
    height: 40,
    borderRadius: 99,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: FONTS.SemiBold,
  },
  closeButton: {
    backgroundColor: '#1976d2',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: FONTS.SemiBold,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    padding: 20,
    fontFamily: FONTS.SemiBold,
  },
  errorMsg:{
    fontFamily:FONTS.Medium,
    fontSize:14,
    color:COLOR.red
  }
});
export default styles;
