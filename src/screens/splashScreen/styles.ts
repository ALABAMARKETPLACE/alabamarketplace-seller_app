import {StyleSheet} from 'react-native';
import COLOR from '../../config/colors';
import FONTS from '../../config/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.orange,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacer: {
    height: 40,
  },
  textContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  appName: {
    color: COLOR.white,
    fontFamily: FONTS.Bold,
    fontSize: 24,
    marginBottom: 4,
  },
  appSubtitle: {
    color: COLOR.white,
    fontFamily: FONTS.Medium,
    fontSize: 14,
    opacity: 0.9,
  },
});

export default styles;
