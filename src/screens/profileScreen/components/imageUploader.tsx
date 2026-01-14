import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Ensure you have react-native-vector-icons installed
import COLOR from '../../../config/colors';

const ImageUploader = ({ imageSource }:any) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{uri:imageSource}} 
          style={styles.profileImage}
        />
        <TouchableOpacity style={styles.editIconContainer} onPress={() => console.log('Edit image pressed')}>
          <Icon name="edit" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ImageUploader;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop:20,
    // paddingBottom:30
  },
  imageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 180,
    height: 180,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: COLOR.primary,
    backgroundColor:COLOR.grey4,
  },
  editIconContainer: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    backgroundColor: COLOR.primary,
    borderRadius: 15,
    padding: 6,
    borderWidth: 2,
    borderColor: '#fff',
  },
});