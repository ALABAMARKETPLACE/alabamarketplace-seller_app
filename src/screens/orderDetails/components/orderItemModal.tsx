import React, { useState, useEffect } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import styles from '../styles';
import COLOR from '../../../config/colors';
import PrimaryButton from '../../../components/primaryButton';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const OrderItemModal = (props: any) => {
  const products = props?.item || [];
  const navigation: any = useNavigation();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isOrderModalVisible, setOrderModalVisible] = useState(false);

  // Handle smooth modal transitions with proper timing
  useEffect(() => {
    if (props.open) {
      setOrderModalVisible(true);
    }
  }, [props.open]);

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => setSelectedItem(item)}
      style={[
        styles.modalProduct,
        selectedItem?.id === item.id && {
          borderColor: COLOR.primary,
          borderWidth: 2,
        },
      ]}>
      <Image
        source={{ uri: item.image }}
        style={styles.modalProductImg}
        resizeMode="cover"
      />
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={styles.text1} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.text5}>Product Code : {item.sku}</Text>
        <View style={styles.modalProductBox1}>
          <Text style={styles.text4}>Qty: {item.quantity}</Text>
          <Text style={styles.text8}>${item.totalPrice.toFixed(2)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const handleProceed = () => {
    if (selectedItem) {
      // Close the modal and navigate directly
      setOrderModalVisible(false);
      setTimeout(() => {
        props?.onClose?.();
        // Navigate with the default quantity of 1
        navigation.navigate('Substitute', {
          item: selectedItem,
          orderId:props?.orderId
        });
      }, 300);
    }
  };

  const handleCloseOrderModal = () => {
    setOrderModalVisible(false);
    setTimeout(() => {
      props?.onClose?.();
    }, 300);
  };

  return (
    <Modal
      isVisible={isOrderModalVisible}
      onBackButtonPress={handleCloseOrderModal}
      style={styles.modalContainer}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      animationOutTiming={300}
      backdropTransitionInTiming={300}
      backdropTransitionOutTiming={300}
      useNativeDriver={true}
      hideModalContentWhileAnimating={true}>
      <View style={styles.modalBox1}>
        <View style={styles.modalheader}>
          <Text style={styles.text7}>Order Items</Text>
          <TouchableOpacity onPress={handleCloseOrderModal}>
            <Ionicons name="close-outline" size={24} color={COLOR.grey} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={products}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          style={{ maxHeight: Dimensions.get('screen').height / 1.5 - 60 }}
          ListFooterComponent={<View style={{ height: 16 }} />}
        />
        <PrimaryButton
          disabled={!selectedItem}
          title="SUBSTITUTE NOW"
          onPress={handleProceed}
        />
      </View>
    </Modal>
  );
};

export default OrderItemModal;