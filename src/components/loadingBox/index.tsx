import React from 'react';
import {View, Dimensions, ActivityIndicator, StyleSheet} from 'react-native';
import COLOR from '../../config/colors';

function LoadingBox(props: any) {
  const itemCount = props?.array?.length || 4;

  return (
    <View style={[styles.container, props.style]}>
      {(props?.array ? props?.array : [1, 2, 3, 4]).map((item: number) => {
        return (
          <View key={item} style={styles.skeletonItem}>
            <View style={styles.skeletonRow}>
              <View style={[styles.skeletonBar, {width: Dimensions.get('window').width - 32, height: 40}]} />
              <View style={[styles.skeletonBar, {width: 200, height: 15, marginTop: 6}]} />
            </View>
          </View>
        );
      })}
      <View style={styles.loaderOverlay}>
        <ActivityIndicator size="large" color={COLOR.primary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    position: 'relative',
  },
  skeletonItem: {
    marginBottom: 20,
    borderRadius: 4,
  },
  skeletonRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  skeletonBar: {
    backgroundColor: COLOR.grey1,
    borderRadius: 4,
  },
  loaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoadingBox;
