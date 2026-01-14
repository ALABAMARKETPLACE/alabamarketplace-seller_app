import React from 'react';
import moment from 'moment';
import styles from '../styles';
import {View, Text} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const OrderStatusStepper = (props: any) => {
  return (
    <View style={{marginTop: 10}}>
      {props?.status?.length ? (
        <View>
          {props?.status?.map((item: any, i: number) => {
            return (
              <View style={styles.steperBox} key={i}>
                <View style={styles.steperBox1}>
                  <Ionicons name="checkmark" color={'#fff'} />
                </View>
                <View
                  style={[
                    i + 1 === props?.status?.length
                      ? styles.steperItemInactive
                      : styles.steperItem,
                  ]}>
                  <Text style={[styles.text1, {marginTop: -4}]}>
                    {item?.status} -{' '}
                    <Text style={styles.text5}>
                      {moment(item?.updatedAt).format('lll')}
                    </Text>
                  </Text>
                  <Text style={styles.text5}>{item?.remark}</Text>
                </View>
              </View>
            );
          })}
        </View>
      ) : null}
    </View>
  );
};

export default OrderStatusStepper;
