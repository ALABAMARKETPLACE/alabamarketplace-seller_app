import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import React, { memo } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import styles from '../styles';
import COLOR from '../../../config/colors';

const RefundItem = ({item}: any) => {
  const Settings = useSelector((state: any) => state?.Settings?.Settings);
  const navigation: any = useNavigation();

  // Fallbacks for missing data
  const orderId = item?.order_id ?? 'N/A';
  const status = item?.status?.toLowerCase() ?? 'unknown';
  const username = item?.customer?.username ?? 'Unknown User';
  const refundAmount = item?.refund_amount ?? '0.00';
  const imageUri = item?.order?.orderItems?.[0]?.image ?? null;

  // Handle navigation to details
  const handlePress = () => {
    navigation.navigate('RefundDetails', {refundId: item?.id});
  };

  const formatStatus = (status: string) => {
    return status
      .replace(/[_-]/g, ' ')             // replace _ and - with space
      .replace(/[^a-zA-Z\s]/g, '')       // remove all non-letters and non-space characters
      .split(' ')
      .filter(Boolean)                  // remove empty strings caused by multiple spaces
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
        <View style={styles.cardBox2}>
          <Text style={styles.orderId} numberOfLines={1}>
            Order ID: {orderId}
          </Text>
          <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    status === 'approved'
                      ? COLOR.primary2
                      : COLOR.red,
                },
              ]}>
              <Text
                style={[
                  styles.statusText,
                  {
                    color:
                     status === 'approved' ? COLOR.grey9 : COLOR.white,
                    
                  },
                ]}>
                {formatStatus(status)}
              </Text>
            </View>
        </View>
        <View style={styles.cardBox1}>
          <View style={styles.imageContainer}>
            {imageUri ? (
              <Image
                source={{uri: imageUri}}
                style={styles.cardImg}
                resizeMode="cover"
                accessibilityLabel={`Product image for order ${orderId}`}
              />
            ) : (
              <View style={[styles.cardImg, styles.placeholderImage]}>
                <Text style={styles.placeholderText}>No Image</Text>
              </View>
            )}
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.username} numberOfLines={1}>
              {username.charAt(0).toUpperCase() + username.slice(1)}
            </Text>

            <Text style={styles.date}>
              Date: {moment(item?.refundDate).format('DD/MM/YYYY')}
            </Text>
          </View>
          <View style={styles.amountContainer}>
            <Text style={styles.amount}>
              {Settings?.currency ?? 'USD'}{' '}
              {parseFloat(refundAmount).toFixed(2)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default memo(RefundItem);
