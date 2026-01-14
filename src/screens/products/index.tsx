import {
  Text,
  View,
  FlatList,
  Platform,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import TabHeader from '../../navigations/tabHeader';
import styles from './styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import API from '../../config/api';
import { GET } from '../../utils/apiCalls';
import ProductItem from './components/productItem';
import EmptyBox from '../../components/emptyBox';
import COLOR from '../../config/colors';
import LoadingBox from '../../components/loadingBox';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import DatabaseService from '../../services/database';
import NetworkService from '../../services/networkService';
import SyncService from '../../services/syncService';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProductScreen = (props: any) => {
  const Settings = useSelector((item: any) => item?.Settings?.Settings);
  const navigation: any = useNavigation();
  const [loading1, setLoading1] = useState(true);
  const [loading2, setLoading2] = useState(false);
  const [products, setProducts] = useState<any>([]);
  const [meta, setMeta] = useState<any>({});
  const [loadingMore, setloadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState<any>(null);
  const [offlineProducts, setOfflineProducts] = useState<any[]>([]);
  const [filteredOfflineProducts, setFilteredOfflineProducts] = useState<any[]>(
    [],
  );
  const [showOfflineProducts, setShowOfflineProducts] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    initializeServices();
    const unsubscribe = props.navigation.addListener('focus', () => {
      setPage(1);
      setQuery('');
      fetchProducts(1, '');
      loadOfflineProducts();
    });
    return unsubscribe;
  }, [props.navigation]);

  useEffect(() => {
    // Subscribe to network changes
    const unsubscribe = NetworkService.subscribe(state => {
      const connected = state.isConnected && state.isInternetReachable === true;
      setIsOnline(connected);
      // Don't auto-sync - let user manually sync when ready
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const initializeServices = async () => {
    try {
      await DatabaseService.initDatabase();
      await loadOfflineProducts();
    } catch (error) {
      console.error('Error initializing services:', error);
    }
  };

  const loadOfflineProducts = async () => {
    try {
      const offline = await DatabaseService.getOfflineProducts();
      setOfflineProducts(offline);
      setFilteredOfflineProducts(offline);
    } catch (error) {
      console.error('Error loading offline products:', error);
    }
  };

  const handleSync = async () => {
    if (syncing) return;

    setSyncing(true);
    try {
      const result = await SyncService.syncOfflineProducts();
      if (result.success > 0 || result.failed > 0) {
        Alert.alert(
          'Sync Complete',
          `Successfully synced ${result.success} product(s).${
            result.failed > 0 ? ` ${result.failed} failed.` : ''
          }`,
          [
            {
              text: 'OK',
              onPress: async () => {
                // Reload both online and offline products
                setLoading1(true);
                await Promise.all([
                  fetchProducts(1, query || ''),
                  loadOfflineProducts(),
                ]);
                setLoading1(false);
              },
            },
          ],
        );
      } else {
        // Even if no products to sync, refresh the list
        await Promise.all([
          fetchProducts(1, query || ''),
          loadOfflineProducts(),
        ]);
      }
    } catch (error) {
      console.error('Sync error:', error);
      Alert.alert('Sync Error', 'Failed to sync products. Please try again.');
    } finally {
      setSyncing(false);
    }
  };

  const LoadMore = () => {
    if (meta?.hasNextPage && !loadingMore) {
      setloadingMore(true);
      const nextPage = page + 1;
      setPage(nextPage);
      fetchProducts(nextPage, query || '');
    }
  };

  const clear = () => {
    setQuery(null);
    setPage(1);
    if (isOnline) {
      fetchProducts(1, '');
    } else {
      // Reset offline filter
      setFilteredOfflineProducts(offlineProducts);
    }
  };

  const fetchProducts = async (currentP: number = 1, search: string = '') => {
    try {
      // Build URL with query params - storeId is extracted from JWT token on server
      const url = `${API.PRODUCTS_BYSTORE}?order=DESC&page=${currentP}&take=10${
        search ? `&query=${encodeURIComponent(search)}` : ''
      }`;

      const response: any = await GET(url, null);

      if (response?.status) {
        const newProducts = response?.data || [];

        if (Number(currentP) > 1) {
          // Append for pagination
          setProducts((prevValue: any) => [...prevValue, ...newProducts]);
        } else {
          // Replace for new search or initial load
          setProducts(newProducts);
        }

        // Set pagination metadata
        setMeta(response?.meta || {});
      } else {
        console.log('Products fetch failed:', response?.message);
        if (currentP === 1) {
          setProducts([]);
        }
      }
    } catch (err) {
      console.log('fetchProducts error:', err);
      if (currentP === 1) {
        setProducts([]);
      }
    } finally {
      setLoading1(false);
      setLoading2(false);
      setloadingMore(false);
    }
  };

  const goToAddProduct = () => {
    navigation.navigate('addProduct' as never);
  };

  // Map offline product structure to ProductItem-friendly shape
  const mapOfflineToProductItem = (item: any) => {
    return {
      ...item,
      image: item.image,
      name: item.name,
      unit: item.unit ?? item.units ?? 0,
      retail_rate: item.retail_rate,
      price: item.retail_rate,
      status: item.status === 'available',
      isOffline: true,
      synced: item.synced,
      local_id: item.local_id,
    };
  };

  // Get unsynced offline products (synced = 0)
  const unsyncedOfflineProducts = offlineProducts
    .filter(p => p.synced === 0)
    .map(mapOfflineToProductItem);

  // Decide which data to render in the list
  // When online: show unsynced offline products first, then online products
  // When offline: show all offline products (filtered by search)
  const listData = isOnline
    ? [...unsyncedOfflineProducts, ...products]
    : filteredOfflineProducts.map(mapOfflineToProductItem);

  const showingCount = listData?.length || 0;
  const totalCount = isOnline
    ? unsyncedOfflineProducts.length + (meta?.itemCount ?? 0)
    : offlineProducts.length;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#fff' }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      >
        <TabHeader title="Products" />
        <View style={{ flex: 1 }}>
          {loading1 ? (
            <LoadingBox
              array={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
              style={{ padding: 16, flex: 1 }}
            />
          ) : (
            <FlatList
              keyboardShouldPersistTaps={
                Platform.OS === 'ios' ? 'handled' : 'always'
              }
              ListHeaderComponent={
                <View>
                  {/* Offline Products Section (show when offline OR when online with unsynced products) */}
                  {((!isOnline && offlineProducts.length > 0) ||
                    (isOnline &&
                      offlineProducts.some((p: any) => p.synced === 0))) && (
                    <View style={styles.offlineSection}>
                      <View style={styles.offlineHeader}>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <Ionicons
                            name="cloud-offline-outline"
                            size={20}
                            color={COLOR.primary}
                          />
                          <Text style={styles.offlineTitle}>
                            Offline Products (
                            {isOnline
                              ? offlineProducts.filter(
                                  (p: any) => p.synced === 0,
                                ).length
                              : offlineProducts.length}
                            )
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={handleSync}
                          disabled={syncing || !isOnline}
                          style={[
                            styles.syncButton,
                            (!isOnline || syncing) && { opacity: 0.5 },
                          ]}
                        >
                          {syncing ? (
                            <ActivityIndicator
                              size="small"
                              color={COLOR.primary}
                            />
                          ) : (
                            <>
                              <Ionicons
                                name="sync-outline"
                                size={16}
                                color={COLOR.primary}
                              />
                              <Text style={styles.syncButtonText}>Sync</Text>
                            </>
                          )}
                        </TouchableOpacity>
                      </View>
                      <TouchableOpacity
                        onPress={() =>
                          setShowOfflineProducts(!showOfflineProducts)
                        }
                        style={styles.toggleButton}
                      >
                        <Text style={styles.toggleButtonText}>
                          {showOfflineProducts ? 'Hide' : 'Show'} Offline
                          Products
                        </Text>
                        <Ionicons
                          name={
                            showOfflineProducts ? 'chevron-up' : 'chevron-down'
                          }
                          size={20}
                          color={COLOR.primary}
                        />
                      </TouchableOpacity>
                      {showOfflineProducts && (
                        <View style={styles.offlineProductsList}>
                          {offlineProducts.map((item, index) => (
                            <View
                              key={item.local_id || index}
                              style={styles.offlineProductItem}
                            >
                              <View style={{ flex: 1 }}>
                                <Text style={styles.offlineProductName}>
                                  {item.name}
                                </Text>
                                <Text style={styles.offlineProductMeta}>
                                  {item.brand} •{' '}
                                  {item.synced === 0
                                    ? 'Pending Sync'
                                    : 'Synced'}
                                </Text>
                              </View>
                              {item.synced === 0 && (
                                <Ionicons
                                  name="time-outline"
                                  size={20}
                                  color="#ff9800"
                                />
                              )}
                            </View>
                          ))}
                        </View>
                      )}
                    </View>
                  )}

                  <View style={{ flexDirection: 'row' }}>
                    <View style={[styles.searchBox, { marginBottom: 10 }]}>
                      <TextInput
                        placeholder="Search products..."
                        style={styles.searchBoxInput}
                        placeholderTextColor={'grey'}
                        value={query}
                        onChangeText={(txt: any) => {
                          setQuery(txt);
                          if (isOnline) {
                            fetchProducts(1, txt);
                          } else {
                            // Local search on offline products
                            const searchText = txt?.toLowerCase() || '';
                            const filtered = offlineProducts.filter((p: any) =>
                              p?.name
                                ?.toString()
                                .toLowerCase()
                                .includes(searchText),
                            );
                            setFilteredOfflineProducts(filtered);
                          }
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
                            setQuery(null);
                            fetchProducts(1, '');
                          }}
                          name="close-circle-outline"
                          color={'grey'}
                          size={20}
                        />
                      )}
                    </View>
                  </View>
                  <View style={styles.headerBox}>
                    <Text style={styles.text1}>
                      {isOnline
                        ? `Showing ${showingCount} of ${totalCount}`
                        : `Showing ${showingCount} offline product(s)`}
                    </Text>
                    <View style={{ flex: 1 }} />
                    <TouchableOpacity onPress={clear}>
                      <Text style={styles.cleartext}>Clear</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              }
              contentContainerStyle={{
                margin: 10,
                paddingBottom: 15,
              }}
              data={listData}
              renderItem={({ item, index }) => (
                <View>
                  {/* Show separator before first online product when there are offline products */}
                  {isOnline &&
                    unsyncedOfflineProducts.length > 0 &&
                    index === unsyncedOfflineProducts.length && (
                      <View style={styles.sectionSeparator}>
                        <View style={styles.separatorLine} />
                        <Text style={styles.sectionTitle}>Synced Products</Text>
                        <View style={styles.separatorLine} />
                      </View>
                    )}
                  <ProductItem key={index} item={item} Settings={Settings} />
                </View>
              )}
              keyExtractor={(item, index) =>
                `${item._id || item.local_id || index}`
              }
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
                  title={'No Products found.'}
                />
              }
              ListFooterComponent={
                products?.length > 9 ? (
                  <TouchableOpacity onPress={() => LoadMore()}>
                    {loadingMore ? (
                      <View style={styles.loadingBox}>
                        <ActivityIndicator size={'small'} color={'grey'} />
                      </View>
                    ) : null}
                    {meta?.hasNextPage && (
                      <Text style={styles.text4}>Load More</Text>
                    )}
                  </TouchableOpacity>
                ) : null
              }
            />
          )}

          {/* Floating Add Product Button */}
          <TouchableOpacity
            style={styles.floatingButton}
            onPress={goToAddProduct}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={30} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ProductScreen;
