import React from 'react';
import styles from '../styles';
import {View, Text, Image, TouchableOpacity} from 'react-native';

const DetailsItem = (props: any) => {
  return (
    <TouchableOpacity style={styles.ProductItem}>
      <View>
        <Image source={{uri: props?.item?.image}} style={styles.ProductImage} />
      </View>
      <View style={{marginLeft: 10}}>
        <Text style={styles.text3}>{props?.item?.name}</Text>
        <Text style={styles.text2}>
          Product Code:
          <Text style={styles.text3}>{` ${props?.item?.sku}`}</Text>
        </Text>
        <Text style={[styles.text3, {marginTop: 10}]}>
          {Number(props?.item?.totalPrice).toFixed(2)} {props?.currency}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default DetailsItem;
