import moment from 'moment';
import Fonts from '../../../config/fonts';
import COLOR from '../../../config/colors';
import {useNavigation} from '@react-navigation/native';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {OrderStatus} from '../../../utils/orderStatusColors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {PaymentType} from '../../../utils/paymentType';

const OrderItem = (props: any) => {
  const {item, Settings} = props;
  const navigation: any = useNavigation();
  const imageSource = item?.image ? {uri: item.image} : null;
  return (
    <TouchableOpacity
      style={styles.OrderItem}
      onPress={() =>
        navigation.navigate('orderDetails', {details: props?.item})
      }>
      <View style={styles.Box1}>
        <View style={styles.row}>
          <View style={styles.imgBox}>
            {imageSource ? (
              <Image source={imageSource} style={styles.ProductImage} />
            ) : (
              <Ionicons name={'cube-outline'} size={35} color={'#000'} />
            )}
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.text2}>{item?.name}</Text>
            <Text style={styles.text1}>{item?.order_id}</Text>
            <Text style={styles.text3}>
              {`expected on ${moment(item?.delivery_date).format(
                'dddd Do MMM',
              )}`}
            </Text>
          </View>
        </View>
        <Text style={styles.text1}>
          {`${Settings?.currency ?? ''} ${item?.grandTotal}`}
        </Text>
      </View>
      <View style={styles.Capsules}>
        <Text
          style={[styles.status, {color: OrderStatus(item?.status)?.color}]}>
          {OrderStatus(item?.status).text}
        </Text>
        <Text style={styles.status}>{moment(item?.createdAt).fromNow()}</Text>
        <Text style={styles.status}>{PaymentType(item?.paymentType)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  OrderItem: {
    backgroundColor: COLOR.white,
    padding: 15,
    borderRadius: 18,
    marginBottom: 15,
    marginHorizontal: 5,
    shadowColor: COLOR.grey,
    shadowOffset: {width: 5, height: 5},
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  Box1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  Capsules: {
    flexDirection: 'row',
    backgroundColor: COLOR.white,
    gap: 10,
    marginTop: 10,
  },
  imgBox: {
    width: 60,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    gap: 5,
  },
  row: {
    flexDirection: 'row',
    gap: 5,
  },
  text1: {
    color: COLOR.black,
    fontSize: 15,
    fontFamily: Fonts.SemiBold,
  },
  text2: {
    fontSize: 12,
    fontFamily: Fonts.Medium,
    color: COLOR.grey9,
  },
  text3: {
    fontSize: 11,
    color: COLOR.grey8,
    fontFamily: Fonts.Medium,
  },
  status: {
    color: '#000',
    fontSize: 12,
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontFamily: Fonts.SemiBold,
    borderRadius: 15,
    paddingVertical: 8,
    backgroundColor: COLOR.grey2,
  },
  ProductImage: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
});

export default OrderItem;
