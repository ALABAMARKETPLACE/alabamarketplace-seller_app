import {StyleSheet} from 'react-native';
import COLOR from '../../config/colors';
import Fonts from '../../config/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  box: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: Fonts.SemiBold,
    color: '#000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Fonts.Regular,
    color: 'grey',
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  stepContainer: {
    alignItems: 'center',
  },
  stepDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLOR.grey4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepDotActive: {
    backgroundColor: COLOR.primary,
  },
  stepDotCompleted: {
    backgroundColor: '#4CAF50',
  },
  stepNumber: {
    fontSize: 14,
    fontFamily: Fonts.SemiBold,
    color: '#fff',
  },
  stepLine: {
    flex: 1,
    height: 3,
    backgroundColor: COLOR.grey4,
    marginHorizontal: 5,
  },
  stepLineActive: {
    backgroundColor: COLOR.primary,
  },
  stepLabel: {
    fontSize: 10,
    fontFamily: Fonts.Medium,
    color: 'grey',
    marginTop: 5,
    textAlign: 'center',
  },
  stepLabelActive: {
    color: COLOR.primary,
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: Fonts.Medium,
    color: '#333',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: Fonts.Regular,
    color: '#000',
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    fontFamily: Fonts.Regular,
    marginTop: 5,
  },
  row: {
    flexDirection: 'row',
    gap: 15,
  },
  halfInput: {
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 30,
    marginBottom: 40,
    paddingTop: 10,
  },
  backButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontFamily: Fonts.SemiBold,
    color: '#333',
  },
  nextButton: {
    flex: 2,
    backgroundColor: COLOR.primary,
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontFamily: Fonts.SemiBold,
    color: '#fff',
  },
  disabledButton: {
    backgroundColor: COLOR.grey4,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  countryCode: {
    width: 80,
  },
  phoneNumber: {
    flex: 1,
  },
  loginLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  loginText: {
    fontSize: 14,
    fontFamily: Fonts.Regular,
    color: 'grey',
  },
  loginTextBold: {
    fontSize: 14,
    fontFamily: Fonts.SemiBold,
    color: COLOR.primary,
  },
  uploadBox: {
    borderWidth: 2,
    borderColor: COLOR.grey4,
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  uploadBoxActive: {
    borderColor: COLOR.primary,
    backgroundColor: '#fff5f8',
  },
  uploadText: {
    fontSize: 14,
    fontFamily: Fonts.Medium,
    color: 'grey',
    marginTop: 10,
  },
  uploadedFile: {
    fontSize: 12,
    fontFamily: Fonts.Regular,
    color: COLOR.primary,
    marginTop: 5,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  successIcon: {
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontFamily: Fonts.SemiBold,
    color: '#4CAF50',
    marginBottom: 10,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 14,
    fontFamily: Fonts.Regular,
    color: 'grey',
    textAlign: 'center',
    lineHeight: 22,
  },
  successButton: {
    marginTop: 30,
    width: '100%',
  },
  scrollViewContent: {
    paddingBottom: 200,
  },
  dropdownButton: {
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 14,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownButtonText: {
    fontSize: 15,
    fontFamily: Fonts.Regular,
    color: '#000',
  },
  dropdownPlaceholder: {
    color: 'grey',
  },
  multiSelectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  multiSelectChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR.primary + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  multiSelectChipText: {
    fontSize: 12,
    fontFamily: Fonts.Medium,
    color: COLOR.primary,
    marginRight: 5,
  },
  datePickerButton: {
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 14,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default styles;
