import {
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FONTS from '../../config/fonts';
import Button from '../button';

const Alerts = (props: any) => {
  return (
    <Modal
      isVisible={props.visible}
      onSwipeComplete={() => props.close()}
      onBackButtonPress={() => props.close()}
      style={styles.ModalStyle}>
      <StatusBar backgroundColor="rgba(0,0,0,0.69)" />
      <View style={styles.modalBox}>
        <View style={styles.headerBox}>
          <Text style={styles.headertext}>{props?.title}</Text>
          <TouchableOpacity onPress={() => props.close()}>
            <Ionicons name="close" color={'grey'} size={30} />
          </TouchableOpacity>
        </View>
        <View style={styles.box}>
          {props?.type === 'warning' ? (
            <Ionicons name="warning-outline" size={30} color={'orange'} />
          ) : null}
          {props?.type === 'error' ? (
            <Ionicons name="alert-circle-outline" size={30} color={'red'} />
          ) : null}
          {props?.type === 'success' ? (
            <Ionicons
              name="checkmark-circle-outline"
              size={30}
              color={'green'}
            />
          ) : null}
          {props?.type === 'info' ? (
            <Ionicons
              name="information-circle-outline"
              size={30}
              color={'#208bb3'}
            />
          ) : null}
          <Text style={styles.text1}>{props?.desc}</Text>
        </View>
        <View style={{margin: 10}} />
        <Button
          text={props?.button}
          loading={props?.loading}
          onPress={() => (props?.submit ? props?.submit() : null)}
        />
        <View style={{margin: 10}} />
      </View>
    </Modal>
  );
};

export default Alerts;

const styles = StyleSheet.create({
  ModalStyle: {
    margin: 0,
    justifyContent: 'flex-end',
  },

  modalBox: {
    backgroundColor: 'white',
    maxHeight: Dimensions.get('window').height / 2,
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

  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  headertext: {
    color: '#000',
    fontFamily: FONTS.SemiBold,
    fontSize: 20,
    marginBottom: 5,
    marginRight: 10,
  },
  text1: {
    fontFamily: FONTS.SemiBold,
    fontSize: 16,
    flex: 1,
    color: 'grey',
  },
});
