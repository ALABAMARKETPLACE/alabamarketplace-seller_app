import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Dimensions,
  FlatList,
} from 'react-native';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-picker';
import FONTS from '../../../config/fonts';
import COLOR from '../../../config/colors';
import orderStatus from './orderStatus.json';
import Ionicons from 'react-native-vector-icons/Ionicons';
import InputBox from '../../../components/inputBox';
import Button from '../../../components/button';
import API from '../../../config/api';
import {useState} from 'react';
import {PUT} from '../../../utils/apiCalls';
import moment from 'moment';

const ChangeStatus = (props: any) => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [remark, setRemark] = useState('');
  const [datepicker, setDatepicker] = useState(false);
  const [delivery_date, setDelivery_date] = useState(
    props?.details?.delivery_date,
  ) as any;

  const submit = async () => {
    const url = `${API.ORDER_STATUS_UPDATE}${props?.details?.id}`;
    try {
      setLoading(true);
      let data = {
        status: status,
        remark: remark,
        delivery_date: delivery_date,
      };
      const response: any = await PUT(url, data);
      if (response.status) props?.refresh();
      else {
        console.log('something went wrong');
        setLoading(false);
      }
    } catch (err) {
      console.log('something went wrong');
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isVisible={props.open}
      useNativeDriverForBackdrop
      onSwipeComplete={() => props.close()}
      onBackButtonPress={() => props.close()}
      style={styles.ModalStyle}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        children={
          <>
            <StatusBar backgroundColor="rgba(0,0,0,0.69)" />
            <View style={styles.modalBox}>
              <View style={styles.headerBox}>
                <Text style={styles.countryTxt3}>Order Status</Text>
                <TouchableOpacity onPress={() => props.close()}>
                  <Ionicons name="close" color={'#000'} size={22} />
                </TouchableOpacity>
              </View>
              <FlatList
                persistentScrollbar
                contentContainerStyle={{marginBottom: 10}}
                keyboardShouldPersistTaps="always"
                data={orderStatus}
                renderItem={({item, index}) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.item}
                    onPress={() => setStatus(item.value)}>
                    <Text style={styles.text1}>{item?.text}</Text>
                    <Ionicons
                      name={
                        status === item?.value
                          ? 'radio-button-on'
                          : 'radio-button-off-outline'
                      }
                      size={20}
                      color={status === item?.value ? 'green' : COLOR.grey2}
                    />
                  </TouchableOpacity>
                )}
              />
              <TouchableOpacity
                style={styles.btn1}
                onPress={() => setDatepicker(true)}>
                <Text style={styles.text2}>
                  {delivery_date
                    ? moment(delivery_date).format('l')
                    : 'Select Delivery Date'}{' '}
                </Text>
                <Ionicons name="calendar" size={20} color={COLOR.grey4} />
              </TouchableOpacity>
              <DatePicker
                date={new Date()}
                modal
                mode={'datetime'}
                open={datepicker}
                onConfirm={date => {
                  setDelivery_date(date);
                  setDatepicker(false);
                }}
                onCancel={() => setDatepicker(false)}
              />
              <InputBox
                label={''}
                textAlignVertical="top"
                placeholder={'Enter any remark'}
                value={remark}
                onChangeText={(value: any) => setRemark(value)}
                rows={3}
                boxStyle={{marginBottom: 10}}
              />
              <Button
                text={'Submit'}
                onPress={() => submit()}
                loading={loading}
              />
            </View>
          </>
        }
      />
    </Modal>
  );
};
export default ChangeStatus;

const styles = StyleSheet.create({
  modalBox: {
    backgroundColor: 'white',
    height: Dimensions.get('window').height / 1.3,
    paddingHorizontal: 20,
    paddingVertical: 10,
    paddingTop: 20,
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
  },
  headerBox: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginBottom: 20,
  },
  ModalStyle: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  countryTxt3: {
    color: '#000',
    fontFamily: FONTS.Bold,
    fontSize: 20,
    marginBottom: 10,
  },
  item: {
    paddingVertical: 10,
    borderBottomColor: COLOR.grey2,
    borderBottomWidth: 1,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 5,
  },
  text1: {
    minWidth: 100,
    color: '#000',
    fontFamily: FONTS.SemiBold,
    fontSize: 16,
    textTransform: 'capitalize',
    marginBottom: 5,
    flex: 1,
  },
  btn1: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderColor: COLOR.grey4,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
  },
  text2: {
    color: 'grey',
    fontSize: 16,
    fontFamily: FONTS.Regular,
  },
});
