import React from 'react';
import styles from '../styles';
import {Text, View} from 'react-native';
import Statuses from './orderStatus.json';
const Status = (props: any) => {
  const checkColor = (value: any) => {
    let color: any = Statuses.filter(i => i.value === value);
    if (color?.length) {
      return color[0]?.color;
    } else {
      return 'grey';
    }
  };
  return (
    <View style={[styles.status]}>
      <Text style={[styles.statustext, {color: checkColor(props?.value)}]}>
        {props?.value}
      </Text>
    </View>
  );
};

export default Status;
