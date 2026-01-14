import { StyleSheet } from 'react-native';
import COLOR from '../../config/colors';

const styles = StyleSheet.create({
  ScrollView: {
    flexGrow: 1,
    backgroundColor: COLOR.white,
    padding: 16,
    gap: 10,
  },
  container: {
    flex: 1,
    backgroundColor: COLOR.white,
  },
  buttonContainer: {
    padding: 16,
    backgroundColor: COLOR.white,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  }
});

export default styles;