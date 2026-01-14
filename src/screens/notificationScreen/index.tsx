import { StyleSheet, Text, View, FlatList } from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import API from '../../config/api';
import { GET } from '../../utils/apiCalls';
import NotificationItem from './component/item';
import COLOR from '../../config/colors';
import StackHeader from '../../navigations/stackHeader';

interface Notification {
  id: number;
  type: string;
  message: string;
  title: string;
  typeId: string;
  image: string;
  createdAt: string;
}

interface Meta {
  total: number;
  page: number;
  take: number;
  totalPages: number;
}

const NotificationScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [data, setData] = useState<Notification[]>([]);
  const [meta, setMeta] = useState<Meta | null>(null);
  const [page, setPage] = useState(1);

  const loadData = useCallback(async (pageNum: number, isLoadMore: boolean = false) => {
    try {
      if (isLoadMore) {
        setIsFetchingMore(true);
      } else {
        setIsLoading(true);
      }
      let url = API.NOTIFICATION_GET + `?page=${pageNum}&take=${10}&order=DESC`;
      const response: any = await GET(url, false);
      
      if (response?.data && response?.meta) {
        setData(prev => isLoadMore ? [...prev, ...response.data] : response.data);
        setMeta(response.meta);
      }
    } catch (err) {
      console.log(err);
    } finally {
      if (isLoadMore) {
        setIsFetchingMore(false);
      } else {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadData(1);
  }, [loadData]);

  const handleLoadMore = () => {
    if (isFetchingMore || !meta || page >= meta.totalPages) return;
    const nextPage = page + 1;
    setPage(nextPage);
    loadData(nextPage, true);
  };

  const renderFooter = () => {
    if (!isFetchingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <Text style={styles.loadingText}>Loading more...</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
     <StackHeader title="Notification"/>
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      ) : data.length > 0 ? (
        <FlatList
          data={data}
          renderItem={({ item }) => <NotificationItem item={item} />}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.2}
          ListFooterComponent={renderFooter}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No notifications available</Text>
        </View>
      )}
    </View>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.white,
    paddingTop: 16,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666666',
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});