import React, { useEffect, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import EmptyBox from '../../components/emptyBox';
import LoadingBox from '../../components/loadingBox';
import API from '../../config/api';
import COLOR from '../../config/colors';
import TabHeader from '../../navigations/tabHeader';
import { GET } from '../../utils/apiCalls';
import { Card1, Card2, Card3 } from './components/Cards';
import FilterPicker from './components/filterPicker';
import SettlementItem from './components/settlementItem';
import EnhancedOrderSummaryHeader from './components/summaryHeader';

const SettlementScreen = (props: any) => {
  const [page, setPage] = useState(1);
  const [card, setCard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterModal, setFilterModal] = useState(false);
  const [filterOption, setFilterOption] = useState<any>({
    id: 1,
    text: 'Order Summary',
    value: 'order_summary',
  });

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      var filter: any = {
        value: props?.route?.params?.filter ?? 'order_summary',
        text: props?.route?.params?.text ?? 'Order Summary',
      };
      setPage(1);
      setFilterOption(null);
      getOrderCount(1, filter?.value);
    });
    return unsubscribe;
  }, [filterOption]);

  const clear = () => {
    setFilterOption({
      id: 1,
      text: 'Order Summary',
      value: 'order_summary',
    });
    getOrderCount(1, 'order_summary');
    setTimeout(() => {
      setPage(1);
    }, 50);
  };

  const getOrderCount = async (page: any, tab: any) => {
    const url =
      tab === 'order_summary'
        ? API.ORDER_GETCOUNT
        : tab === 'settlement_summary'
        ? API.SETTLEMENT_DETAILS_SUMMARY
        : `${API.SETTLEMENT_DETAILS_HISTORY}?order=ASC&page=${page}&take=10`;
    try {
      const response: any = await GET(url, null);
      if (response.status) {
        const cardd: any =
          tab === 'order_summary'
            ? Card1(response?.data)
            : tab === 'settlement_summary'
            ? Card2(response?.data)
            : Card3(response?.data);
        setCard(cardd);
      } else {
        console.log('something went wrong 1');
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
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{flex: 1, backgroundColor: '#fff'}}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
      <TabHeader title="Settlement" />
      {loading ? (
        <LoadingBox
          array={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
          style={{padding: 16, flex: 1}}
        />
      ) : (
        <FlatList
        showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={
            Platform.OS === 'ios' ? 'handled' : 'always'
          }
          ListHeaderComponent={
            <EnhancedOrderSummaryHeader
        filterOption={filterOption}
        setFilterModal={setFilterModal}
        clear={clear}
      />
          }
          contentContainerStyle={{
            margin: 15,
            paddingBottom: 15,
            flexGrow: 1,
          }}
          data={card}
          renderItem={({item, index}) => (
            <SettlementItem key={index} item={item} />
          )}
          keyExtractor={(_, index) => `${index}`}
          ListEmptyComponent={
            <EmptyBox
              icon={
                <Ionicons
                  name={'library-sharp'}
                  size={50}
                  color={COLOR.grey5}
                />
              }
              desc={` `}
              title={'No Settlements.'}
            />
          }
        />
      )}
      {filterModal && filterModal ? (
        <FilterPicker
          onSelect={(val: any) => {
            setFilterModal(false);
            setFilterOption(val);
            getOrderCount(page, val?.value);
          }}
          open={filterModal}
          close={() => setFilterModal(false)}
        />
      ) : null}
    </KeyboardAvoidingView>
  );
};

export default SettlementScreen;
