import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Modal from 'react-native-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Geolocation from 'react-native-geolocation-service';

import FONTS from '../../config/fonts';
import Fonts from '../../config/fonts';
import InputBox from '../inputBox';
import COLOR from '../../config/colors';

import {AUTO_COMPLETE, GET_GEOCODE, GET_PLACE} from '../../utlis/locationCalls';
import {LOCATION_PERMISSION} from '../../utlis/permissions';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const PlacePicker = (props: any) => {
  const [loading, setLoading] = useState<any>(false);
  const [text, setText] = useState<any>(null);
  const [recommendation, setRecommendation] = useState<string[]>([]);

  const searchLocation = async (value: any) => {
    try {
      setText(value);
      if (value?.length > 2) {
        setLoading(true);
        var response: any = await AUTO_COMPLETE(value);
        if (response?.length) {
          setRecommendation(response);
        } else {
          setRecommendation([]);
        }
      } else {
        setRecommendation([]);
      }
      setLoading(false);
    } catch (err) {
      console.log('searchLocation', err);
    }
  };

  const geocdeLocation = async () => {
    try {
      const checkPermission = await LOCATION_PERMISSION();
      if (checkPermission) {
        setLoading(true);
        Geolocation.getCurrentPosition(
          async position => {
            let coords = position?.coords;
            const response: any = await GET_GEOCODE(
              coords?.latitude,
              coords?.longitude,
            );
            if (response?.country) {
              setRecommendation([]);
              setText(null);
              props.onChangeText(response);
              props.close();
            }
            setLoading(false);
          },
          error => {
            setLoading(false);
            console.log(error.code, error.message);
          },
          {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
        );
      }
    } catch (err) {
      setLoading(false);
      console.log('geocdeLocation', err);
    }
  };

  const convertLocation = async (item: any) => {
    try {
      setLoading(true);
      var response: any = await GET_PLACE(item);
      if (response?.country) {
        setLoading(false);
        setRecommendation([]);
        setText(null);
        response["searchItem"] = item?.value
        props.onChangeText(response);
        props.close();
      }
    } catch (err) {
      setLoading(false);
      console.log('convertLocation', err);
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
        <View>
          <ScrollView contentContainerStyle={styles.modalBox}>
            <View style={styles.headerBox}>
              <Text style={styles.countryTxt3}>Select Location</Text>
              <TouchableOpacity onPress={() => props.close()}>
                <Ionicons name="close" color={'#000'} size={22} />
              </TouchableOpacity>
            </View>
            <InputBox
              loading={loading}
              placeholder={'Search Locations'}
              value={text}
              showClear={text?.length ? true : false}
              onChangeText={(value: any) => searchLocation(value)}
              onClearText={() => searchLocation(null)}
            />
            {recommendation?.length ? (
              recommendation?.map((item: any) => {
                return (
                  <TouchableOpacity
                    key={item?.key}
                    style={styles.item}
                    onPress={() => convertLocation(item)}>
                    <Ionicons
                      color={'grey'}
                      name="location-outline"
                      size={20}
                    />
                    <View>
                      <Text style={styles.text3}>{item?.value}</Text>
                      <Text style={styles.text4}>{item?.desc}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })
            ) : (
              <TouchableOpacity
                style={styles.item}
                onPress={() => geocdeLocation()}>
                <MaterialIcons
                  name="my-location"
                  style={{marginLeft: 10, fontSize: 25, color: COLOR.primary}}
                />
                <Text style={styles.text3}>Get my current location</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default PlacePicker;

const styles = StyleSheet.create({
  ModalStyle: {
    margin: 0,
    justifyContent: 'flex-end',
  },

  modalBox: {
    minHeight: Dimensions.get('window').height / 2,
    maxHeight: Dimensions.get('window').height,
    backgroundColor: 'white',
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
  countryTxt3: {
    color: '#000',
    fontFamily: FONTS.SemiBold,
    fontSize: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 10,
  },
  text3: {
    fontFamily: Fonts.Medium,
    color: '#000',
    fontSize: 16,
  },
  text4: {
    fontFamily: Fonts.Medium,
    color: 'grey',
    fontSize: 12,
  },
});
