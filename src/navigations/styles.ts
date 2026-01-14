import {Dimensions, StyleSheet} from 'react-native';
import FONTS from '../config/fonts';
import COLOR from '../config/colors';
const styles = StyleSheet.create({
  tabBarStyle: {
    paddingBottom: 5,
    paddingTop: 5,
    fontFamily: FONTS.SemiBold,
  },
  NotificationButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  TabHeadertxt1: {
    fontFamily: FONTS.Medium,
    fontSize: 14,
    color: COLOR.grey8,
    width: Dimensions.get('window').width / 2,
  },
  TabHeadertxt:{
    fontFamily: FONTS.Medium,
    fontSize: 20,
    color: COLOR.black,
    width: Dimensions.get('window').width / 2,
  },
  TabHeaderBox: {
    flexDirection: 'row',
    gap: 16,
  },
  bellBox: {
    backgroundColor: COLOR.grey2,
    height: 37,
    width: 37,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  NotiBox2: {
    backgroundColor: 'red',
    position: 'absolute',
    height: 20,
    width: 20,
    borderRadius: 17,
    top: -3,
    right: 0,
    left: 15,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    borderColor: '#fff',
    borderWidth: 0.5,
  },
  NotiBoxtxt: {
    color: '#fff',
    fontSize: 10,
  },
  headerTitleStyle: {
    fontFamily: FONTS.SemiBold,
    fontSize: 20,
    color: '#000',
  },
  ProfileImage: {
    width: 35,
    height: 35,
    borderRadius: 100,
  },
  // Removed activeTab background - no background color for selected tabs
});
export default styles;
