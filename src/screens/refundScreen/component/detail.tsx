import {View, Text, StyleSheet, ScrollView, Image, Alert} from 'react-native';
import React, {useEffect, useState} from 'react';
import API from '../../../config/api';
import {useRoute} from '@react-navigation/native';
import {GET, POST, PUT} from '../../../utils/apiCalls';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FONTS from '../../../config/fonts';
import COLOR from '../../../config/colors';
import PrimaryButton from '../../../components/primaryButton';
import ConfirmationModal from '../../../components/confirmationModal';
import ToastModal from '../../../components/sucessModal';
import Alerts from '../../../components/alert';

const RefundDetail = () => {
  const route: any = useRoute();
  let id = route?.params?.refundId;
  const [data, setData] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [sucessModal,setSucessModal] = useState(false)
  const [toastType, setToastType] = useState('success');
  const [message, setMessage] = useState('');
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      let url = API.REFUND_DETAIL_GET + id;
      const response: any = await GET(url, false);
      if (response?.status) {
        setData(response?.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  if (!data) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const formatStatus = (status: string) => {
    return status
      .replace(/[_-]/g, ' ') // replace _ and - with space
      .replace(/[^a-zA-Z\s]/g, '') // remove all non-letters and non-space characters
      .split(' ')
      .filter(Boolean) // remove empty strings caused by multiple spaces
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };
  const handleConfirmGoBack = async () => {
    setOpenModal(false)
    setIsLoading(true);
    try {
      let url = API.REFUND_APPROVAL + data?.id;
      console.log("--url--",url)
      const resp: any = await PUT(url, {});
      if(resp?.status){
        loadData()
        setToastType('success');
        setMessage(resp?.message);
        setSucessModal(true)
      }else{
        setToastType('danger');
        setMessage(resp?.message);
        setSucessModal(true)
      }
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingBottom: 30}}>
      {/* Customer Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Customer Information</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Icon name="person" size={22} color={COLOR.grey6} />
            <Text style={styles.infoText}>{data.customer.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Icon name="email" size={22} color={COLOR.grey6} />
            <Text style={styles.infoText}>{data.customer.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Icon name="phone" size={22} color={COLOR.grey6} />
            <Text style={styles.infoText}>
              {data.customer.countrycode} {data.customer.phone}
            </Text>
          </View>
        </View>
      </View>

      {/* Refund Amount */}
      <View style={[styles.section]}>
        <Text style={styles.sectionTitle}>Refund Amount</Text>
        <View style={styles.card}>
          <View style={styles.amountContainer}>
            <Text style={styles.amountText}>AED {data.refund_amount}</Text>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    data?.status === 'approved'
                      ? COLOR.lightGreen
                      : COLOR.light,
                },
              ]}>
              <Text
                style={[
                  styles.statusText,
                  {
                    color:
                      data.status === 'approved' ? COLOR.success : COLOR.red,
                  },
                ]}>
                {formatStatus(data.status)}
              </Text>
            </View>
          </View>
          <Text style={styles.infoText}>
            Processed on:{' '}
            {new Date(data.refund_processed_date).toLocaleDateString()}
          </Text>
        </View>
        {data?.status !== 'approved' ? (
          <PrimaryButton
            style={{marginTop: 20}}
            title="Process Refund"
            loading={isLoading}
            onPress={() => setOpenModal(true)}
          />
        ) : (
          <PrimaryButton
            title="Already Refunded"
            disabled={true}
            style={{marginTop: 20}}
            onPress={() => console.log('-----')}
          />
        )}
      </View>

      {/* Refund Reason */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Refund Reason</Text>
        <View style={styles.card}>
          <Text style={styles.infoText}>Reason : {data.reason}</Text>
          {data.admin_note && (
            <Text style={[styles.infoText, styles.adminNote]}>
              Admin Note: {data.admin_note}
            </Text>
          )}
        </View>
      </View>

      {/* Order Product Item */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Items</Text>
        <View style={styles.card}>
          {data?.order?.orderItems?.map((item: any, index: number) => (
            <View key={index} style={styles.itemRow}>
              {item?.image && (
                <Image
                  source={{uri: item?.image}}
                  style={styles.itemImage}
                  resizeMode="contain"
                />
              )}
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item?.name}</Text>
                <Text style={styles.itemDetail}>
                  Quantity: {item?.quantity}
                </Text>
                <Text style={styles.itemDetail}>
                  Total: AED {item?.totalPrice.toFixed(2)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Payment Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Details</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Payment Type</Text>
            <Text style={styles.infoText}>
              {data?.order?.orderPayment?.paymentType}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Amount</Text>
            <Text style={[styles.infoText, {color: COLOR.primary}]}>
              AED {data?.order?.orderPayment?.amount.toFixed(2)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Status</Text>
            <Text style={styles.infoText}>
              {data?.order?.orderPayment?.status.charAt(0).toUpperCase() +
                data?.order?.orderPayment?.status.slice(1)}
            </Text>
          </View>
        </View>
      </View>

      {/* Delivery Address */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Icon name="location-on" size={22} color={COLOR.grey6} />
            <Text style={styles.infoText}>
              {data?.order?.address?.fullAddress}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>City</Text>
            <Text style={styles.infoText}>{data?.order?.address?.city}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>State</Text>
            <Text style={styles.infoText}>{data?.order?.address?.state}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Pin</Text>
            <Text style={styles.infoText}>
              {data?.order?.address?.pin_code}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Icon name="phone" size={22} color={COLOR.grey6} />
            <Text style={styles.infoText}>
              {data?.order?.address?.alt_phone}
            </Text>
          </View>
        </View>
      </View>
      {openModal && (
        <Alerts
        visible={openModal}
        onClose={() => setOpenModal(false)}
        submit={handleConfirmGoBack}
        type={'warning'}
        title={'Confirm Refund'}
        desc={'Are you sure you want to refund the amount?'}
        button={'Proceed Now'}
      />
      )}

       
       <ToastModal
        visible={sucessModal}
        onClose={() => setSucessModal(false)}
        type={toastType}
        message={message}
        duration={3000}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLOR.white,
  },
  loadingText: {
    fontSize: 18,
    color: COLOR.grey7,
    fontFamily: FONTS.Regular,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: FONTS.SemiBold,
    color: COLOR.grey10,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLOR.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLOR.grey3,
    shadowColor: COLOR.grey9,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  infoLabel: {
    fontSize: 16,
    fontFamily: FONTS.Medium,
    color: COLOR.grey7,
    width: 100,
  },
  infoText: {
    fontSize: 16,
    fontFamily: FONTS.Regular,
    color: COLOR.grey9,
    marginLeft: 8,
    flex: 1,
  },
  adminNote: {
    color: COLOR.grey6,
    marginTop: 8,
    fontStyle: 'italic',
  },
  amountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  amountText: {
    fontSize: 26,
    fontFamily: FONTS.Bold,
    color: COLOR.primary,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 14,
    fontFamily: FONTS.Medium,
  },
  itemRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.grey3,
    alignItems: 'center',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontFamily: FONTS.Medium,
    color: COLOR.grey10,
    marginBottom: 4,
  },
  itemDetail: {
    fontSize: 14,
    fontFamily: FONTS.Regular,
    color: COLOR.grey7,
    marginTop: 4,
  },
});

export default RefundDetail;
