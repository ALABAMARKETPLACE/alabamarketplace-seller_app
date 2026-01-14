import { StyleSheet } from "react-native";
import COLOR from "../../config/colors";
import FONTS from "../../config/fonts";

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:COLOR.white,
    },
    scrollContent: {
      paddingBottom: 20,
    },
    profileSection: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      backgroundColor: '#FFF',
      marginBottom: 8,
    },
    profileImage: {
      width: 50,
      height: 50,
      borderRadius: 25,
      marginRight: 12,
    },
    profileInfo: {
      flex: 1,
    },
    username: {
      fontSize: 16,
     fontFamily:FONTS.Medium,
      color: COLOR.black,
    },
    email: {
      fontSize: 14,
      fontFamily:FONTS.Regular,
      color: COLOR.grey6,
    },
    optionsSection: {
      backgroundColor: COLOR.white,
      borderRadius: 12,
    },
    optionItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 14,
      borderBottomWidth: 1,
      borderBottomColor: '#E5E7EB',
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: '#F3F4F6',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    optionTextContainer: {
      flex: 1,
    },
    optionText: {
      fontSize: 16,
      fontFamily:FONTS.Medium,
      color: COLOR.black,
    },
    optionSubtitle: {
      fontSize: 14,
      fontFamily:FONTS. Regular,
      color: COLOR.grey6,
      marginTop: 4,
    },
    logoutButton: {
      borderBottomWidth: 0,
    },
    lastOption: {
      borderBottomWidth: 0,
    },
    footerText: {
      textAlign: 'center',
      fontSize: 12,
      color: COLOR.grey6,
      fontFamily:FONTS. Regular,
      marginTop: 20,
    },
    verifyTxt:{
      fontSize: 14,
      fontFamily:FONTS. Medium,
    }
  });
export default styles