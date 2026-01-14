import API from '../../config/api';
import Cards from './components/cards';
import Chart from './components/chart';
import { FlatList, View, Text } from 'react-native';
import { GET } from '../../utils/apiCalls';
import Ionicons from 'react-native-vector-icons/Ionicons';
import React, { useCallback, useState } from 'react';
import TabHeader from '../../navigations/tabHeader';
import COLOR from '../../config/colors';
import OrderItem from '../orderScreen/components/orderItem';
import styles from './styles';
import { useTokenExpiration } from '../../utils/useTokenExpiration';
import moment from 'moment';
import LoadingBox from '../../components/loadingBox';
import EmptyBox from '../../components/emptyBox';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = (props: any) => {
  const Settings = useSelector((item: any) => item?.Settings?.Settings);
  const User = useSelector((item: any) => item?.Auth?.user);
  const storeId = User?.data?.store_id; // Get store_id from user data
  const [count, setCounts] = useState<any>({});
  const [dashboardData, setDashboardData] = useState<any>({});
  const [lastOrders, setLastOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState<any>([]);
  const [topOrder, settopOrder] = useState<number | null>(null);

  useTokenExpiration(); //check for token refresh

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        await Promise.all([
          getDashboardData(),
          getChartData(),
          getOrderCounts(),
          getLastOrders(),
        ]);
        setLoading(false);
      };

      if (storeId) {
        fetchData();
      }
    }, [storeId]),
  );

  const textStyle = {
    fontSize: 14,
    fontFamily: styles.text1.fontFamily,
    color: '#000',
  };

  // Get seller dashboard data (totalOrders, totalProducts, orderTotal, settled_amount)
  const getDashboardData = async () => {
    try {
      if (!storeId) return;
      const response: any = await GET(API.DASHBOARD_DATA + storeId, null);
      if (response?.status) {
        setDashboardData(response);
        // Also set order counts from dashboard response if available
        if (response?.totalOrders !== undefined) {
          setCounts((prev: any) => ({
            ...prev,
            totalOrders: response?.totalOrders,
            totalProducts: response?.totalProducts,
            orderTotal: response?.orderTotal,
            settledAmount: response?.settled_amount,
          }));
        }
      }
    } catch (err) {
      console.log('getDashboardData error:', err);
    }
  };

  // Get last 4 orders for display
  const getLastOrders = async () => {
    try {
      const url = `?order=DESC&page=1&take=4`;
      const response: any = await GET(API.ORDER_GET_BYSTORE + url, null);
      if (response?.status) {
        setLastOrders(response?.data || []);
      }
    } catch (err) {
      console.log('getLastOrders error:', err);
    }
  };

  // Sync all data
  const SyncData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        getDashboardData(),
        getChartData(),
        getOrderCounts(),
        getLastOrders(),
      ]);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  // Get order counts by status
  const getOrderCounts = async () => {
    try {
      const response: any = await GET(API.ORDER_GETCOUNT, null);
      if (response?.status) {
        const countt = {
          pending: response?.data?.pendingOrders || 0,
          packed: response?.data?.packedOrders || 0,
          delivered: response?.data?.deliveredOrders || 0,
          cancelled: response?.data?.cancelledOrders || 0,
        };
        setCounts((prev: any) => ({ ...prev, ...countt }));
      }
    } catch (err) {
      console.log('getOrderCounts error:', err);
    }
  };

  // Calculate max order count for chart scaling
  const TopOrder = (res: any) => {
    try {
      if (!res || res.length === 0) {
        settopOrder(10);
        return;
      }
      const maxOrderCount = Math.max(
        ...res?.map((item: any) => Number(item?.orderCount) || 0),
      );
      settopOrder(maxOrderCount || 10);
    } catch (error) {
      console.log(error);
      settopOrder(10);
    }
  };

  // Get chart data for weekly statistics
  const getChartData = async () => {
    try {
      const response: any = await GET(API.CHART_DATA, null);
      if (response?.status) {
        let res = response?.data?.orderStatistics;
        if (res && res.length > 0) {
          TopOrder(res);
          const arr: any = res.map((item: any) => ({
            value: Number(item?.orderCount) || 0,
            dataPointText: String(item?.orderCount || 0),
            label: moment(item?.orderDate).format('DD MMM'),
            date: new Date(item?.orderDate),
            labelTextStyle: [
              textStyle,
              { transform: [{ rotate: '-30deg' }], marginTop: 5 },
            ],
          }));
          const sorted = arr?.sort((a: any, b: any) => a?.date - b?.date);
          setChartData(sorted);
        } else {
          // Default empty chart data
          setChartData([
            { value: 0, label: '' },
            { value: 0, label: '' },
            { value: 0, label: '' },
            { value: 0, label: '' },
            { value: 0, label: '' },
            { value: 0, label: '' },
            { value: 0, label: '' },
          ]);
        }
      }
    } catch (error) {
      console.log('getChartData error:', error);
      setChartData([]);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#fff' }}>
      <TabHeader title="Home" syncButton={true} SyncData={() => SyncData()} />
      {loading ? (
        <>
          <LoadingBox
            array={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
            style={{ padding: 16, flex: 1 }}
          />
        </>
      ) : (
        <FlatList
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View>
              <Chart
                top={topOrder}
                chartData={chartData}
                textStyle={textStyle}
              />
              <View style={{ margin: 5 }} />
              <Cards count={count} />
              <View style={{ margin: 10 }} />
              <Text
                style={[
                  styles.text3,
                  { fontSize: 18, marginBottom: 15, marginLeft: 10 },
                ]}
              >
                Latest Orders
              </Text>
            </View>
          }
          data={lastOrders}
          renderItem={({ item, index }) => (
            <OrderItem key={index} item={item} Settings={Settings} />
          )}
          keyExtractor={(item, idx) => `${idx}`}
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
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;
