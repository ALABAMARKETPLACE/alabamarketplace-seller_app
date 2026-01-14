import {StyleSheet} from 'react-native';
import COLOR from '../../config/colors';
import FONTS from '../../config/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.white,
  },
  list: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: COLOR.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLOR.grey4,
    padding: 10,
    marginBottom: 10,
    marginHorizontal:20,
    elevation: 1,
    shadowColor: COLOR.grey10,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  cardBox1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardBox2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImg: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: COLOR.grey2,
  },
  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 12,
    color: COLOR.grey7,
    fontFamily: FONTS.Regular,
  },
  infoContainer: {
    flex: 1,
    gap: 6,
  },
  amountContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  orderId: {
    fontSize: 14,
    fontFamily: FONTS.Medium,
    color: COLOR.grey9,
    flex: 1,
  },
  status: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
    fontSize: 12,
    fontFamily: FONTS.Regular,
    color: COLOR.grey9,
    textTransform: 'capitalize',
    overflow: 'hidden',
  },
  approved: {
    backgroundColor: COLOR.primary2,
  },
  pending: {
    backgroundColor: COLOR.red,
  },
  unknown: {
    backgroundColor: COLOR.grey6,
  },
  username: {
    fontSize: 16,
    fontFamily: FONTS.Medium,
    color: COLOR.grey8,
    letterSpacing: 0.5,
  },
  date: {
    fontSize: 12,
    fontFamily: FONTS.Regular,
    color: COLOR.grey7,
  },
  amount: {
    fontSize: 16,
    fontFamily: FONTS.Bold,
    color: COLOR.primary,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 14,
    fontFamily: FONTS.Medium,
  },
  footer: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default styles;
