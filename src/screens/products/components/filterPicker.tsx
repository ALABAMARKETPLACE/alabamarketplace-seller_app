import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Modal from 'react-native-modal';
import FONTS from '../../../config/fonts';
import COLOR from '../../../config/colors';
import Availability from '../components/prodAvailability.json';
import BulkOrder from '../components/prodBulkOrder.json';
import Ionicons from 'react-native-vector-icons/Ionicons';
const FilterPicker = (props: any) => {
  return (
    <Modal
      isVisible={props.open}
      useNativeDriverForBackdrop
      onSwipeComplete={() => props.close()}
      onBackButtonPress={() => props.close()}
      style={styles.ModalStyle}>
      <View style={styles.ModalBox}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
            margin: 5,
            marginBottom: 10,
          }}>
          <Text style={styles.countryTxt3}>
            {props?.type === 'status' ? 'Product Status' : 'Accept Bulk Order'}
          </Text>
          <TouchableOpacity onPress={() => props.close()}>
            <Ionicons name="close" color={'#000'} size={30} />
          </TouchableOpacity>
        </View>
        <ScrollView keyboardShouldPersistTaps={'always'}>
          {(props?.type === 'status' ? Availability : BulkOrder)?.map(
            (data: any) => {
              return (
                <TouchableOpacity
                  key={data?.id}
                  style={styles.item}
                  onPress={() => props.onSelect(data)}>
                  <Text style={styles.text1}>{data?.text}</Text>
                  <Ionicons
                    name={
                      props?.value?.value === data?.value
                        ? 'radio-button-on'
                        : 'radio-button-off-outline'
                    }
                    size={20}
                    color={
                      props?.value?.value === data?.value
                        ? 'green'
                        : COLOR.grey2
                    }
                  />
                </TouchableOpacity>
              );
            },
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};
export default FilterPicker;

const styles = StyleSheet.create({
  ModalStyle: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  ModalBox: {
    backgroundColor: '#fff',
    borderTopEndRadius: 15,
    borderTopStartRadius: 15,
    padding: 16,
    paddingTop: 10,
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
});