import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import API from '../../../config/api';
import {GET} from '../../../utils/apiCalls';
import styles from '../styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLOR from '../../../config/colors';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const ProdDetails = (props: any) => {
  const navigation: any = useNavigation();
  const Settings = useSelector((item: any) => item?.Settings?.Settings);
  const {details}: any = props?.route?.params;
  const [prodDetails, setProdsDetails] = useState<any>({});

  useEffect(() => {
    getProdDetails();
  }, []);

  const getProdDetails = async () => {
    const url = API.PRODUCTS_GETONE_STORE + details?._id;
    try {
      const response: any = await GET(url, null);
      if (response?.status) {
        setProdsDetails(response?.data);
      } else {
        console.log('error');
      }
    } catch (err) {
      console.log('something went wrong');
    }
  };

  const DetailsBox = (key: string, val: string) => {
    try {
      return (
        <View style={styles.rowBox}>
          <Text style={styles.text2}>{key}</Text>
          <Text style={styles.text3}>{val}</Text>
        </View>
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{flexGrow: 1, backgroundColor: '#fff'}}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
      <ScrollView contentContainerStyle={styles.ScrollView}>
        <TouchableOpacity style={styles.ProductItem}>
          <View>
            {prodDetails?.image ? (
              <Image
                source={{uri: prodDetails.image}}
                style={styles.ProductImage}
              />
            ) : (
              <Image
                source={require('../../../assets/images/no_image.jpg')}
                style={styles.ProductImage}
              />
            )}
          </View>
          <View style={{marginLeft: 5, gap: 5}}>
            <Text style={styles.text1}>{prodDetails?.name}</Text>
            <View style={{margin: 2}} />
            <Text style={styles.text2}>
              Product Code:
              <Text style={styles.text3}>{` ${prodDetails?.sku}`}</Text>
            </Text>
            <Text style={styles.text2}>
              Qty:
              <Text style={styles.text3}>{` ${prodDetails?.unit}`}</Text>
            </Text>
            <Text style={styles.text2}>
              Retail rate:
              <Text
                style={
                  styles.text3
                }>{` ${prodDetails?.retail_rate} ${Settings?.currency}`}</Text>
            </Text>
          </View>
        </TouchableOpacity>
        {DetailsBox('Brand', prodDetails?.brand)}
        {DetailsBox('Manufacture', prodDetails?.manufacture)}
        {DetailsBox('Category', prodDetails?.bar_code)}
        {DetailsBox(
          'Purchase Price',
          `${prodDetails?.purchase_rate} ${Settings?.currency}`,
        )}
        {DetailsBox(
          'Retail Price',
          `${prodDetails?.retail_rate} ${Settings?.currency}`,
        )}
        {DetailsBox('Bulk Orders', prodDetails?.bulk_order ? 'Yes' : 'No')}
        {DetailsBox('Barcode', prodDetails?.bar_code)}
        <View style={{flexDirection: 'row'}}>
          <Text style={styles.text2}>Description :</Text>
          <View style={{flex: 1, alignItems: 'flex-end', marginLeft: 5}}>
            <Text style={styles.text3}>{prodDetails?.description}</Text>
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity
        style={styles.BtnBox}
        onPress={() =>
          navigation.navigate('updateProdDetails', {id: details?._id})
        }>
        <Text style={styles.headingText}>Update Details</Text>
        <View style={{flex: 1}} />
        <Ionicons name="arrow-forward" color={COLOR.primary} size={20} />
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

export default ProdDetails;