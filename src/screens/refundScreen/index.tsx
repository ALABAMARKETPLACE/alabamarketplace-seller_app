import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useState, useRef } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, View } from 'react-native';
import LoadingBox from '../../components/loadingBox';
import SearchBar from '../../components/searchBar';
import API from '../../config/api';
import StackHeader from '../../navigations/stackHeader';
import { GET } from '../../utils/apiCalls';
import CategoryBar from './component/category';
import RefundItem from './component/refundItem';
import styles from './styles';

const RefundScreen = () => {
  const [page, setPage] = useState(1);
  const [refunds, setRefunds] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [paginationLoading, setPaginationLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [filterModal, setFilterModal] = useState(false);
  const [categoryId, setCategoryId] = useState('all');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  // Keep track of if a search operation is pending
  const isSearchPendingRef = useRef(false);
  // Store the latest search text
  const latestSearchRef = useRef('');

  // Reset and reload data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      resetAndReload();
    }, []),
  );

  // Handle changes to categoryId and debouncedSearch
  useEffect(() => {
    resetAndReload();
  }, [categoryId, debouncedSearch]);

  // Improved debounce search with latest value tracking
  useEffect(() => {
    // Always update the latest search text reference
    latestSearchRef.current = search;
    
    // Clear any existing timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    // If search is empty, immediately update debouncedSearch
    if (search === '') {
      setDebouncedSearch('');
      isSearchPendingRef.current = false;
      return;
    }
    
    // Mark that a search is pending
    isSearchPendingRef.current = true;
    
    // Set a new timeout
    searchTimeoutRef.current = setTimeout(() => {
      // When the timeout fires, use the LATEST search value (not the one from when timeout was created)
      setDebouncedSearch(latestSearchRef.current);
      isSearchPendingRef.current = false;
    }, 300);
    
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [search]);

  const resetAndReload = async () => {
    // Only proceed if not already loading
    if (loading || paginationLoading) return;

    setRefunds([]);
    setPage(1);
    setHasMoreData(true);
    await loadData(true);
  };

  const loadData = async (refresh = false) => {
    try {
      // If there's a pending search operation, wait for it to finish
      if (isSearchPendingRef.current) {
        // Cancel this request and let the next one handle it
        return;
      }
      
      if (loading || paginationLoading) return;

      // Use different loading state based on whether this is a refresh or pagination
      if (refresh) {
        setLoading(true);
      } else {
        setPaginationLoading(true);
      }

      const currentPage = refresh ? 1 : page;
      
      // Use the latest search value directly to ensure we have the most current state
      const currentSearch = latestSearchRef.current;

      let url =
        API.REFUND_GET +
        `all?page=${currentPage}&customer_name=${currentSearch}&take=10${
          categoryId !== 'all' ? `&status=${categoryId}` : ''
        }`;

      console.log('Fetching from URL:', url);

      const response: any = await GET(url, false);

      if (response?.status) {
        const newData = response.data || [];

        if (refresh) {
          setRefunds(newData);
        } else if (newData.length > 0) {
          // Add only unique items based on their ids
          setRefunds((prevRefunds: any) => {
            // Create a map of existing refund IDs for quick lookup
            const existingIds = new Set(prevRefunds.map((item: any) => item.id));
            
            // Filter out any items from newData that already exist in prevRefunds
            const uniqueNewData = newData.filter((item: any) => !existingIds.has(item.id));
            
            // Return the combined array
            return [...prevRefunds, ...uniqueNewData];
          });
        }

        // Check if we have more pages
        setHasMoreData(newData.length > 0 && (response.meta?.hasNextPage || false));

        if (!refresh) {
          setPage(currentPage + 1);
        }
      } else {
        // If the response status is false, there might be an error or no more data
        setHasMoreData(false);
      }
    } catch (err) {
      console.error('Error loading refunds:', err);
      setHasMoreData(false);
    } finally {
      if (refresh) {
        setLoading(false);
      } else {
        setPaginationLoading(false);
      }
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Use the latest search value
    setDebouncedSearch(latestSearchRef.current);
    resetAndReload();
  }, []);

  const handleLoadMore = () => {
    if (hasMoreData && !loading && !paginationLoading) {
      loadData();
    }
  };

  const handleSearch = (text: any) => {
    setSearch(text);
    // Debouncing is handled by the useEffect
  };

  const handleClear = () => {
    // Immediately clear both search values
    setSearch('');
    setDebouncedSearch('');
    latestSearchRef.current = '';
    
    // Cancel any pending search
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
      isSearchPendingRef.current = false;
    }
    
    // This will also trigger a resetAndReload via the useEffect watching debouncedSearch
  };

  const categories = [
    {
      id: 1,
      name: 'All Refunds',
      value: 'all',
    },
    {
      id: 2,
      name: 'Pending Refunds',
      value: 'waiting_refund',
    },
    {
      id: 3,
      name: 'Approved Refunds',
      value: 'approved',
    },
  ];

  const handleApplyCategory = (id: any) => {
    setCategoryId(id);
    setFilterModal(false);
  };

  const renderFooter = () => {
    if (!paginationLoading) return null;

    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#0000ff" />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StackHeader title="Refund Activity" />
      <SearchBar
        showFilterIcon
        onFilterApply={() => setFilterModal(true)}
        value={search}
        onChangeText={handleSearch}
        onClear={handleClear}
      />
      {loading ? (
        <LoadingBox />
      ) : (
        <FlatList
          data={refunds}
          renderItem={({item}) => <RefundItem item={item} />}
          keyExtractor={(item: any, index) =>
            item.id?.toString() || index.toString()
          }
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.3}
          ListFooterComponent={renderFooter}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#0000ff']}
            />
          }
        />
      )}

      {filterModal && (
        <CategoryBar
          open={filterModal}
          onClose={() => setFilterModal(false)}
          item={categories}
          onApply={handleApplyCategory}
          categoryId={categoryId}
        />
      )}
    </View>
  );
};

export default RefundScreen;