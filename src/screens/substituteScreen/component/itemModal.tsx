import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import styles from '../styles';
import PrimaryButton from '../../../components/primaryButton';
import COLOR from '../../../config/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface Product {
  _id: number;
  name: string;
  image: string;
  description: string;
  price: number;
  title: string;
}

interface ItemModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  item: Product[];
  onDelete: (id: number) => void;
}

const ItemModal = ({open, onClose, item, onDelete,onSubmit}: ItemModalProps) => {

  const renderItem = ({item}: {item: Product}) => (
    <View style={styles.itemContainer}>
      <Image
        source={{uri: item.image}}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={1}>
          {item.description}
        </Text>
        <Text style={styles.price}>AED {item.price}</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(item?._id)}>
        <Ionicons name="trash-outline" size={20} color={COLOR?.red} />
      </TouchableOpacity>
    </View>
  );

  return (
    <Modal
      isVisible={open}
      onBackButtonPress={onClose}
      style={styles.modalContainer}>
      <View style={[styles.modalBox1, styles.modalContent]}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text style={styles.header}>Substituting Products</Text>
          <TouchableOpacity onPress={() => onClose()}>
            <Ionicons name="close-outline" size={24} color={COLOR.black} />
          </TouchableOpacity>
        </View>
        <FlatList
          data={item}
          renderItem={renderItem}
          keyExtractor={item => item._id.toString()}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No products available</Text>
          }
        />
        <View style={{flexDirection: 'row', gap: 10}}>
          <PrimaryButton
            style={{backgroundColor: COLOR.grey6, flex: 1}}
            title="Close"
            onPress={() => onClose()}
          />
          <PrimaryButton
            style={{flex: 1}}
            title="Swap Request"
            onPress={() => onSubmit()}
          />
        </View>
      </View>
    </Modal>
  );
};

export default ItemModal;
