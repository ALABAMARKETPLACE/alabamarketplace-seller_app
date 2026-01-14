import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import COLOR from '../../config/colors';
import Fonts from '../../config/fonts';
const More = (props: any) => {
  return (
    <TouchableOpacity
      onPress={() => (props?.LoadMore ? props?.LoadMore() : null)}
      style={styles.loadmoreBox}>
      {props?.loading ? (
        <ActivityIndicator size={'small'} color={COLOR.primary} />
      ) : (
        <Text style={styles.text4}>Load More + </Text>
      )}
    </TouchableOpacity>
  );
};

export default More;
const styles = StyleSheet.create({
  loadmoreBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  text4: {
    fontFamily: Fonts.SemiBold,
    color: COLOR.primary,
    fontSize: 15,
  },
});
