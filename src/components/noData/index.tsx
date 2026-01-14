import React from 'react';
import {View, Text} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FONTS from '../../config/fonts';
function NoData(props: any) {
  return (
    <View
      style={{
        backgroundColor: '#fff',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <MaterialCommunityIcons name="bookshelf" color={'#e6e6e6'} size={100} />
      <Text style={{color: 'grey', fontFamily: FONTS.Medium}}>No Data</Text>
    </View>
  );
}
export default NoData;
