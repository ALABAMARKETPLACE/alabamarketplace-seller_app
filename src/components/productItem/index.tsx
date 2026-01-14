import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import COLOR from '../../config/colors';
import {AirbnbRating} from 'react-native-ratings';
import {formatPrice} from '../../utils/priceFormat';
import FONTS from '../../config/fonts';
import {useDispatch, useSelector} from 'react-redux';
import {
  addSubtitution,
  deleteSubtitution,
} from '../../redux/slices/substitution';

const ProductItem = (props: any) => {
  const dispatch: any = useDispatch();

  const isDisabled = props?.item?.status === false || props?.item?.unit <= 0;
  const Settings = useSelector((item: any) => item?.Settings?.Settings);
  const SubstituteItem = useSelector((item: any) => item?.Substitution?.ids);

  // Check if current item exists in substitution data array of IDs
  const isInSubstitutes =
    Array.isArray(SubstituteItem) && SubstituteItem.includes(props?.item?._id);

  const Badge = () => {
    const givenDate: any = new Date(props?.item?.createdAt);
    const currentDate: any = new Date();
    const difference = currentDate - givenDate;
    return (
      <View style={{alignSelf: 'flex-start'}}>
        {props?.item?.status === false ? (
          <View style={[styles.Box3, {backgroundColor: '#e0244d'}]}>
            <Text style={styles.text4}>Not Available</Text>
          </View>
        ) : props?.item?.unit <= 0 ? (
          <View style={[styles.Box3, {backgroundColor: '#e0244d'}]}>
            <Text style={styles.text4}>Soldout</Text>
          </View>
        ) : props?.item?.unit <= 5 ? (
          <View style={[styles.Box3, {backgroundColor: '#eb8f15'}]}>
            <Text style={styles.text4}>{`only ${props?.item?.unit} left`}</Text>
          </View>
        ) : typeof difference === 'number' && difference < 43000 ? (
          <View style={[styles.Box3, {backgroundColor: '#15eb72'}]}>
            <Text style={styles.text4}>New</Text>
          </View>
        ) : null}
      </View>
    );
  };

  const stopTouchPropagation = (e: any) => {
    e.stopPropagation();
    return true;
  };

  return (
    <TouchableOpacity
      onPress={() =>
        isInSubstitutes
          ? dispatch(deleteSubtitution(props?.item?._id))
          : dispatch(addSubtitution(props?.item))
      }
      style={[
        styles.ProductItem,
        {
          backgroundColor: COLOR.grey2,
        },
      ]}>
      <ImageBackground
        source={{
          uri: props?.item?.image || 'https://via.placeholder.com/150',
        }}
        style={styles.image}
        resizeMode="contain">
        <Badge />
        <View
          style={styles.CartItemBox}
          onStartShouldSetResponder={stopTouchPropagation}>
          <TouchableOpacity
            style={styles.buttonContainer}
            activeOpacity={1}
            disabled={isDisabled} // Disable button interaction
          >
            <TouchableOpacity
              style={[
                isInSubstitutes ? styles.clearButton : styles.addButton,
                {opacity: isDisabled ? 0.5 : 1},
              ]}
              activeOpacity={0.7}
              disabled={isDisabled}
              onPress={() =>
                isInSubstitutes
                  ? dispatch(deleteSubtitution(props?.item?._id))
                  : dispatch(addSubtitution(props?.item))
              }>
              <Text
                style={
                  isInSubstitutes
                    ? styles.clearButtonText
                    : styles.addButtonText
                }>
                {isInSubstitutes ? 'CANCEL' : 'ADD'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      </ImageBackground>
      <View style={styles.Box}>
        <Text style={styles.text1} numberOfLines={2}>
          {props?.item?.name || 'Product Name'}
        </Text>
        {props?.item?.averageRating >= 0 ? (
          <View style={styles.Box2}>
            <AirbnbRating
              defaultRating={Number(props?.item?.averageRating) || 3}
              showRating={false}
              size={10}
              starContainerStyle={{width: '50%'}}
              isDisabled={true}
            />
            <Text style={styles.text2}>({props?.item?.totalReviews})</Text>
          </View>
        ) : null}
        <Text style={styles.text3}>
          {formatPrice(
            props?.item?.productVariant?.length
              ? props?.item?.productVariant?.[0]?.price
              : props?.item?.retail_rate,
          )}
          <Text style={{fontSize: 10}}> {Settings?.currency}</Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  ProductItem: {
    flex: 1,
    borderColor: COLOR.grey2,
    borderWidth: 1,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: COLOR.grey2,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    justifyContent: 'space-between',
  },
  Box: {
    padding: 8,
    flexDirection: 'column',
  },
  Box2: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  Box3: {
    backgroundColor: 'grey',
    paddingHorizontal: 10,
    borderBottomEndRadius: 10,
    paddingVertical: 4,
  },
  text1: {
    fontSize: 13,
    color: '#000',
    fontFamily: FONTS.Medium,
    marginTop: 2,
  },
  text2: {
    fontSize: 11,
    color: '#000',
    fontFamily: FONTS.Medium,
  },
  text3: {
    fontFamily: FONTS.SemiBold,
    fontSize: 16,
    color: '#000',
    marginTop: 3,
  },
  text4: {
    color: '#fff',
    fontFamily: FONTS.Medium,
    fontSize: 13,
  },
  CartItemBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    marginRight: 5,
    alignSelf: 'flex-end',
  },
  addButton: {
    backgroundColor: '#e6f5ff',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearButton: {
    backgroundColor: '#ffebeb',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: COLOR.primary,
    fontFamily: FONTS.Medium,
    fontSize: 12,
  },
  clearButtonText: {
    color: '#e0244d',
    fontFamily: FONTS.Medium,
    fontSize: 12,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR.primary,
    borderRadius: 6,
    paddingVertical: 3,
  },
  quantityBtn: {
    width: 33,
    height: 28,
    borderRadius: 12,
    backgroundColor: COLOR.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityBtnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: FONTS.SemiBold,
  },
  quantityText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: FONTS.SemiBold,
    marginHorizontal: 10,
  },
  buttonContainer: {
    padding: 10,
    marginBottom: -5,
    marginRight: -5,
    paddingTop: 18,
    paddingLeft: 18,
  },
});

export default ProductItem;
