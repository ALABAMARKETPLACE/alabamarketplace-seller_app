import {
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Modal from 'react-native-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CountryCodes from './countryCodes.json';
import FONTS from '../../config/fonts';
import Fonts from '../../config/fonts';
import InputBox from '../inputBox';
import COLOR from '../../config/colors';

const CountryPicker = (props: any) => {
  const [countries, setCountries] = useState<any>(CountryCodes);

  const search = (val: any) => {
    try {
      const searchTerm = val.trim().toLowerCase();
      const filteredCountries = CountryCodes.filter(
        country =>
          country?.name?.toLowerCase().includes(searchTerm) ||
          country?.dial_code?.includes(searchTerm),
      );
      setCountries(filteredCountries);
    } catch (err) {
      setCountries([]);
    }
  };

  return (
    <Modal
      isVisible={props.visible}
      onSwipeComplete={() => props.close()}
      onBackButtonPress={() => props.close()}
      style={styles.ModalStyle}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <StatusBar backgroundColor="rgba(0,0,0,0.69)" />
        <View style={styles.modalBox}>
          <View style={styles.headerBox}>
            <Text style={styles.countryTxt3}>Select Country</Text>
            <TouchableOpacity onPress={() => props.close()}>
              <Ionicons name="close" color={'#000'} size={22} />
            </TouchableOpacity>
          </View>
          <InputBox
            placeholder={'Search Country'}
            onChangeText={(val: any) => search(val)}
          />
          <FlatList
            contentContainerStyle={{marginTop: 10}}
            keyboardShouldPersistTaps="always"
            data={countries}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.countryItem}
                onPress={() => {
                  props.onChangeText(item);
                  props.close();
                }}>
                <Text style={styles.countryTxt1}>{item.dial_code} - </Text>
                <Text style={styles.countryTxt2}>{item.name}</Text>
                <Ionicons
                  name={
                    props.value === item?.dial_code
                      ? 'radio-button-on'
                      : 'radio-button-off'
                  }
                  color={'green'}
                  size={22}
                />
              </TouchableOpacity>
            )}
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default CountryPicker;

const styles = StyleSheet.create({
  ModalStyle: {
    margin: 0,
    justifyContent: 'flex-end',
  },

  modalBox: {
    backgroundColor: 'white',
    height: Dimensions.get('window').height / 2,
    paddingHorizontal: 20,
    paddingVertical: 10,
    paddingTop: 20,
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
  },

  headerBox: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginBottom: 20,
  },

  countryItem: {
    flexDirection: 'row',
    height: 50,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.grey2,
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  countryTxt1: {
    color: '#000',
    fontFamily: FONTS.SemiBold,
    fontSize: 20,
    marginBottom: 5,
    marginRight: 10,
  },

  countryTxt2: {
    color: 'grey',
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    flex: 1,
  },
  countryTxt3: {
    color: '#000',
    fontFamily: FONTS.SemiBold,
    fontSize: 20,
  },

  inputBox: {
    borderColor: '#c9c9c9',
    borderWidth: 1,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },

  input: {
    flex: 1,
    fontFamily: Fonts.Medium,
    padding: 6,
    paddingLeft: 15,
    fontSize: 14,
    color: '#000',
  },
});
