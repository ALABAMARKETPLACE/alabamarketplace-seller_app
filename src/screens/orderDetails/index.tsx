import {
  View,
  Text,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  TouchableOpacity,
} from 'react-native';
import moment from 'moment';
import styles from './styles';
import API from '../../config/api';
import COLOR from '../../config/colors';
import {useSelector} from 'react-redux';
import Status from './components/status';
import {GET, PUT} from '../../utils/apiCalls';
import DetailsItem from './components/details';
import React, {useCallback, useEffect, useState} from 'react';
import ChangeOrderStatus from './components/changeStatus';
import Ionicons from 'react-native-vector-icons/Ionicons';
import OrderStatusStepper from '../orderScreen/components/statusStep';
import PrimaryButton from '../../components/primaryButton';
import OrderItemModal from './components/orderItemModal';
import {useFocusEffect} from '@react-navigation/native';

const OrderDetails = (props: any) => {
  const {details} = props?.route?.params;

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<any>({});
  const [statusModal, setStatusModal] = useState(false);
  const [filterOption, setFilterOption] = useState<any>({});
  const [showSubstituteModal, setShowSubstituteModal] = useState(false);
  console.log('---order?.status-----', order?.status);
  useFocusEffect(
    useCallback(() => {
      getOrderDetails();
    }, []),
  );

  const getOrderDetails = async () => {
    const url = API.ORDER_GETONE_SELLER + details?.order_id;
    try {
      const response: any = await GET(url, null);
      if (response?.status) {
        setOrder(response?.data);
        setFilterOption({
          ...filterOption,
          value: response?.data?.status,
          text: response?.data?.status,
        });
      } else {
        console.log('error');
      }
    } catch (err) {
      console.log('something went wrong');
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{flex: 1, backgroundColor: '#fff'}}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
        
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.sectionBox}>
          {order?.status !== 'delivered' ? (
            <Text style={styles.text6}>
              Expected delivery {moment(order?.delivery_date).format('lll')}
            </Text>
          ) : null}
          <Text style={styles.headingText}>Status</Text>
          <View style={styles.rowBox}>
            <Text style={styles.text2}>Status</Text>
            <View style={{flex: 1}} />
            <Status value={order?.status} />
          </View>
          <View style={styles.rowBox}>
            <Text style={styles.text2}>Order ID: </Text>
            <Text style={styles.text3}>{order?.order_id}</Text>
          </View>
          <View style={styles.line} />
          <View style={styles.rowBox}>
            <Text style={styles.text2}>Order Placed: </Text>
            <Text style={styles.text3}>
              {moment(order?.createdAt).format('lll')}
            </Text>
          </View>
          <OrderStatusStepper status={order?.orderStatus} />
          {(order?.status === 'pending' || order?.status === 'processing') && (
            <PrimaryButton
              style={{marginVertical: 10, marginHorizontal: 20}}
              title={'Substitute'}
              onPress={() => setShowSubstituteModal(true)}
            />
          )}
        </View>

        <View style={styles.sectionBox}>
          <Text style={styles.headingText}>Products</Text>
          {order?.orderItems?.map((item: any, idx: number) => {
            return <DetailsItem key={idx} item={item} />;
          })}
        </View>
        <View style={styles.sectionBox}>
          <Text style={styles.headingText}>Shipping Address</Text>
          <Text style={styles.text3}>{order?.address?.type}</Text>
          <Text style={styles.text4}>
            {order?.address?.flat},{order?.address?.street},
            {order?.address?.city},{order?.address?.pin_code}
          </Text>
          <Text style={styles.text4}>{order?.address?.fullAddress}</Text>
          <Text style={styles.text4}>{order?.address?.state}</Text>
          <Text style={styles.text3}>
            {order?.address?.code} {order?.address?.alt_phone}
          </Text>
        </View>
        {statusModal ? (
          <ChangeOrderStatus
            details={details}
            refresh={() => {
              setStatusModal(false);
              getOrderDetails();
            }}
            open={statusModal}
            close={() => setStatusModal(false)}
          />
        ) : null}
      </ScrollView>
      <TouchableOpacity
        style={styles.BtnBox}
        onPress={() => setStatusModal(true)}>
        <Text style={[styles.headingText, {color: COLOR.primary}]}>
          Change Status
        </Text>
        <View style={{flex: 1}} />
        <Ionicons name="arrow-forward" color={COLOR.primary} size={20} />
      </TouchableOpacity>
      {showSubstituteModal && (
        <OrderItemModal
          open={showSubstituteModal}
          item={order?.orderItems}
          orderId={order?.order_id}
          onClose={() => setShowSubstituteModal(false)}
        />
      )}
    </KeyboardAvoidingView>
  );
};

export default OrderDetails;
