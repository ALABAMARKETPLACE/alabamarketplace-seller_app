import {
  View,
  Text,
  FlatList,
  Platform,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import styles from './styles';
import API from '../../config/api';
import {GET} from '../../utils/apiCalls';
import OrderItem from './components/orderItem';
import React, {useEffect, useState} from 'react';
import TabHeader from '../../navigations/tabHeader';
import {useNavigation} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FilterPicker from '../orderDetails/components/filterPicker';
import COLOR from '../../config/colors';
import EmptyBox from '../../components/emptyBox';
import LoadingBox from '../../components/loadingBox';
import {useSelector} from 'react-redux';
import {SafeAreaView} from 'react-native-safe-area-context';

const OrderScreen = (props: any) => {
  const Settings = useSelector((item: any) => item?.Settings?.Settings);
  const navigation: any = useNavigation();
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState<any>({});
  const [query, setQuery] = useState<any>('');
  const [orders, setOrders] = useState<any>([]);
  const [status, setStatus] = useState<any>('');
  const [filterModal, setFilterModal] = useState(false);
  const [loadingMore, setloadingMore] = useState(false);
  const [filterOption, setFilterOption] = useState<any>(null);

  const [loading1, setLoading1] = useState(true);
  const [loading2, setLoading2] = useState(false);
  const [loading3, setLoading3] = useState(false);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      const routeFilter = props?.route?.params?.filter;
      const routeText = props?.route?.params?.text;
      const filter = routeFilter ? {value: routeFilter, text: routeText} : null;

      setPage(1);
      setQuery('');
      setStatus(null);

      if (filter) {
        setFilterOption(filter);
        getOrders(1, '', filter.value);
      } else {
        setFilterOption({});
        getOrders(1, '', null);
      }

      // Clear route params after use
      props.navigation.setParams({filter: '', text: ''});
    });
    return unsubscribe;
  }, [props.navigation, props?.route?.params?.filter]);

  const LoadMore = () => {
    if (meta?.hasNextPage && !loadingMore) {
      setloadingMore(true);
      const nextPage = page + 1;
      setPage(nextPage);
      getOrders(nextPage, query || '', filterOption?.value);
    }
  };

  const clear = () => {
    setFilterOption({});
    setQuery('');
    setPage(1);
    getOrders(1, '', '');
  };

  const getOrders = async (currPage: number, Query: string, Status: string | null) => {
    try {
      // Build URL with query params - storeId is extracted from JWT token on server
      let url = `?order=DESC&page=${currPage}&take=10`;

      if (Query) {
        url += `&orderId=${encodeURIComponent(Query)}`;
      }
      if (Status) {
        url += `&status=${encodeURIComponent(Status)}`;
      }

      const response: any = await GET(API.ORDER_GET_BYSTORE + url, null);

      if (response?.status) {
        const newOrders = response?.data || [];

        if (Number(currPage) > 1) {
          // Append for pagination
          setOrders((prevValue: any) => [...prevValue, ...newOrders]);
        } else {
          // Replace for initial load or new filter
          setOrders(newOrders);
        }

        // Set pagination metadata
        setMeta(response?.meta || {});
      } else {
        console.log('Orders fetch failed:', response?.message);
        if (currPage === 1) {
          setOrders([]);
        }
      }
    } catch (err) {
      console.log('getOrders error:', err);
      if (currPage === 1) {
        setOrders([]);
      }
    } finally {
      setLoading1(false);
      setLoading2(false);
      setLoading3(false);
      setloadingMore(false);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={{flex: 1, backgroundColor: COLOR.white}}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{flex: 1}}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
        <TabHeader title="Orders" />
        <View style={{flex: 1}}>
        {loading1 ? (
          <LoadingBox
            array={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
            style={{padding: 16, flex: 1}}
          />
        ) : (
          <FlatList
            keyboardShouldPersistTaps={
              Platform.OS === 'ios' ? 'handled' : 'always'
            }
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View>
                <View
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    gap: 8,
                    marginBottom: 15,
                  }}>
                  <View style={styles.searchBox}>
                    <TextInput
                      placeholder="Search Order IDs. . .  "
                      style={styles.searchBoxInput}
                      placeholderTextColor={'grey'}
                      value={query}
                      onChangeText={(txt: any) => {
                        setQuery(txt);
                        setLoading2(true);
                        getOrders(page, txt, filterOption?.value);
                      }}
                    />
                    {loading2 ? (
                      <ActivityIndicator />
                    ) : !query ? (
                      <Ionicons
                        name="search-outline"
                        color={'grey'}
                        size={20}
                      />
                    ) : (
                      <Ionicons
                        onPress={() => {
                          setQuery('');
                          getOrders(page, '', filterOption?.value);
                        }}
                        name="close-circle-outline"
                        color={'grey'}
                        size={20}
                      />
                    )}
                  </View>
                  <TouchableOpacity
                    style={styles.filterBox}
                    onPress={() => setFilterModal(true)}>
                    <Text style={[styles.searchBoxInput, {margin: 2}]}>
                      {filterOption?.text ?? 'All'}
                    </Text>
                    <Ionicons
                      name="chevron-down-outline"
                      color={'grey'}
                      size={20}
                    />
                  </TouchableOpacity>
                </View>
                <View style={styles.headerBox}>
                  <Text style={styles.text1}>
                    {filterOption?.text ?? 'Showing'} {orders?.length} of{' '}
                    {meta?.itemCount ?? 0}
                  </Text>
                  <View style={{flex: 1}} />
                  <TouchableOpacity onPress={clear}>
                    <Text style={styles.cleartext}>Clear</Text>
                  </TouchableOpacity>
                </View>
              </View>
            }
            contentContainerStyle={{
              margin: 10,
              paddingBottom: 15,
              flexGrow: 1,
            }}
            data={orders}
            renderItem={({item, index}) => (
              <OrderItem key={index} item={item} Settings={Settings} />
            )}
            keyExtractor={(item: any, index: number) => `${index}`}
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
                title={'No Orders found.'}
              />
            }
            ListFooterComponent={
              orders?.length > 9 ? (
                <TouchableOpacity onPress={() => LoadMore()}>
                  {loadingMore ? (
                    <View style={styles.loadingBox}>
                      <ActivityIndicator size={'small'} color={'grey'} />
                    </View>
                  ) : (
                    meta?.hasNextPage && (
                      <Text style={styles.text4}>Load More</Text>
                    )
                  )}
                </TouchableOpacity>
              ) : null
            }
          />
        )}
      </View>
      {filterModal && filterModal ? (
        <FilterPicker
          value={filterOption}
          onSelect={(val: any) => {
            setFilterModal(false);
            setFilterOption(val);
            setPage(1);
            getOrders(1, query, val?.value);
          }}
          open={filterModal}
          close={() => setFilterModal(false)}
        />
      ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OrderScreen;
