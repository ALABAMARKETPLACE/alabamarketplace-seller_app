import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import COLOR from '../../../config/colors';
import FONTS from '../../../config/fonts';
import {useNavigation} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ProductItem = ({item, Settings}: any) => {
  const navigation: any = useNavigation();
  const navigateToDetails = () => {
    navigation.navigate('prodDetails', {details: item});
  };
  return (
    <TouchableOpacity style={styles.container} onPress={navigateToDetails}>
      {/* Offline Badge */}
      {item?.isOffline && item?.synced === 0 && (
        <View style={styles.offlineBadge}>
          <Ionicons name="cloud-offline" size={12} color="#fff" />
          <Text style={styles.offlineBadgeText}>Pending Sync</Text>
        </View>
      )}

      <View style={styles.row}>
        <Image
          resizeMode="cover"
          source={
            item?.image
              ? {uri: item.image}
              : require('../../../assets/images/no_image.jpg')
          }
          style={styles.image}
        />
        <View style={styles.details}>
          <View style={styles.header}>
            <Text style={[styles.text1, styles.productName]} numberOfLines={2} ellipsizeMode="tail">
              {item?.name}
            </Text>
            {item?.averageRating > 0 && (
              <View style={styles.rating}>
                <Ionicons name="star" size={12} color={COLOR.primary} />
                <Text style={styles.text2}>
                  {item?.averageRating?.toFixed(1)}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.text3} numberOfLines={1}>
            {item?.price
              ? `Price: ${item.price} ${Settings?.currency || ''}`
              : 'Price: N/A'}
          </Text>
          <Text style={styles.text3} numberOfLines={1}>
            {item?.unit > 0 ? `Unit: ${item.unit} pc` : 'Out of Stock'}
          </Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.text1} numberOfLines={1}>
          {item?.retail_rate?.toFixed(2)} {Settings?.currency || ''}
        </Text>
        <Text
          style={[
            styles.status,
            {color: item?.status ? '#65cf7c' : '#ff1212'},
          ]}>
          {item?.status ? 'Active' : 'Inactive'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLOR.white,
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 5,
    marginBottom: 10,
    gap: 10,
    minHeight: 110,
    shadowColor: COLOR.grey,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: COLOR.grey2,
    borderWidth: 1,
    borderColor: COLOR.grey3,
  },
  details: {
    flex: 1,
    gap: 5,
    minWidth: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flexShrink: 0,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  text1: {
    color: COLOR.black,
    fontSize: 14,
    fontFamily: FONTS.SemiBold,
  },
  text2: {
    fontSize: 12,
    fontFamily: FONTS.Medium,
    color: COLOR.black,
    textAlignVertical: 'center',
  },
  text3: {
    fontSize: 12,
    color: COLOR.grey9,
    fontFamily: FONTS.Medium,
  },
  status: {
    fontSize: 13,
    fontFamily: FONTS.SemiBold,
    flexShrink: 0,
  },
  productName: {
    flex: 1,
    flexShrink: 1,
  },
  offlineBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ff9800',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 10,
  },
  offlineBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontFamily: FONTS.SemiBold,
  },
});

export default ProductItem;
