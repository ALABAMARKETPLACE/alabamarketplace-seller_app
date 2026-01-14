import {
  View,
  Text,
  FlatList,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
  BackHandler,
  Alert,
} from 'react-native';
import React, {useEffect, useState, useCallback} from 'react';
import {GET, POST} from '../../utils/apiCalls';
import API from '../../config/api';
import CategoryBar from './component/category';
import styles from './styles';
import {
  useRoute,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import ProductItem from '../../components/productItem';
import COLOR from '../../config/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PrimaryButton from '../../components/primaryButton';
import {
  addSubtitution,
  clearAllSubtitution,
  deleteSubtitution,
} from '../../redux/slices/substitution';
import ItemModal from './component/itemModal';
import ConfirmationModal from '../../components/confirmationModal';
import FormModal from './component/formModal';
import Alerts from '../../components/alert';
import ToastModal from '../../components/sucessModal';
import SearchBar from '../../components/searchBar';

const SubstituteScreen = () => {
  const dispatch: any = useDispatch();
  const route: any = useRoute();
  const navigation: any = useNavigation();
  const User: any = useSelector((item: any) => item?.Auth?.user?.data);
  const SubstituteItem: any = useSelector((item: any) => item?.Substitution);
  const [page, setPage] = useState<number>(1);
  const [take] = useState<number>(10);
  const [category, setCategory] = useState<any>();
  const [search, setSearch] = useState<any>('');
  const [filterModal, setFilterModal] = useState(false);
  const [formModal, setFormModal] = useState(false);
  const [categoryId, setCategoryId] = useState(
    route?.params?.item?.productDetails?.subCategory,
  );
  const [product, setProduct] = useState<any>([]);
  const [sucessModal, setSucessModal] = useState(false);
  const [toastType, setToastType] = useState('success');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [substitutionItemModal, setSubstitutionItemModal] = useState(false);
  const [confirmBackModal, setConfirmBackModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [meta, setMeta] = useState<any>({
    page: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  useEffect(() => {
    categories();
    loadData();
  }, []);

  useEffect(() => {
    // Reset page when search or category changes
    setPage(1);
    setProduct([]);
    loadData(1);
  }, [search, categoryId]);

  // Handle back button press
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (SubstituteItem?.data.length > 0) {
          // If there's substitution data, show the confirmation modal
          setConfirmBackModal(true);
          return true; // Prevent default back behavior
        }
        // Otherwise allow normal back navigation
        return false;
      };

      // Add event listener for hardware back button
      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        // Remove the event listener on cleanup
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [SubstituteItem?.data]),
  );

  // Handle navigation event to intercept navigation.goBack()
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e: any) => {
      // If there's substitution data and this isn't a confirmed navigation
      if (
        SubstituteItem?.data.length > 0 &&
        e.data.action.type !== 'CONFIRMED_NAVIGATION'
      ) {
        // Prevent default navigation behavior
        e.preventDefault();
        // Show confirmation modal
        setConfirmBackModal(true);
      }
    });

    return unsubscribe;
  }, [navigation, SubstituteItem?.data]);

  const handleConfirmGoBack = () => {
    setConfirmBackModal(false);
    dispatch(clearAllSubtitution());

    setTimeout(() => {
      navigation.goBack();
    }, 0);
  };

  const handleCancelGoBack = () => {
    setConfirmBackModal(false);
  };

  const categories = async () => {
    try {
      const response: any = await GET(API.STORE_SEARCH_GETINFO, null);
      if (response?.status) {
        setCategory([
          {_id: '0', name: 'All'},
          ...(response?.data?.category || []),
        ]);
      }
    } catch (error) {
      console.log('----err----', error);
    }
  };

  const loadData = async (pageNumber = page) => {
    try {
      setLoading(pageNumber === 1);
      setLoadingMore(pageNumber > 1);

      let queryParams = `?storeId=${User?.store_id}&subCategory=${categoryId}&query=${search}&page=${pageNumber}&take=${take}&instock=true&order=DESC`;

      const response: any = await GET(
        API.PRODUCT_SEARCH_NEW_SINGLE + queryParams,
        null,
      );

      if (response?.status) {
        if (pageNumber === 1) {
          setProduct(response?.data);
        } else {
          setProduct((prev: any) => [...prev, ...response?.data]);
        }

        if (response?.meta) {
          setMeta(response.meta);
          setPage(response.meta.page);
        }
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleLoadMore = () => {
    if (!loadingMore && meta.hasNextPage) {
      loadData(page + 1);
    }
  };

  const renderFooter = () => {
    if (!loadingMore) return null;

    return (
      <View style={{paddingVertical: 20}}>
        <ActivityIndicator size="small" color={COLOR.primary} />
      </View>
    );
  };

  const handleApplyCategory = (id: any) => {
    setCategoryId(id);
    setFilterModal(false);
  };

  const handleSearch = (val: string) => {
    setSearch(val);
  };

  const onSubmit = async (val: any) => {
    try {
      setLoading2(true);
      let url = API.SUBSTITUTION_CREATE;
      let obj = {
        orderItemId: route?.params?.item?.id,
        availableQuantity: Number(val?.availableQuantity),
        remark: val?.remark,
        orderId: route?.params?.orderId,
        substitute: SubstituteItem?.ids,
      };
      const resp: any = await POST(url, obj);
      if (resp?.status) {
        setFormModal(false);
        setToastType('success');
        setMessage(resp?.message);
        setSucessModal(true);
        dispatch(clearAllSubtitution());
      } else {
        setToastType('danger');
        setMessage(resp?.message);
        setSucessModal(true);
        setErrorMessage(resp?.message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading2(false);
    }
  };

  return (
    <View style={styles.container}>
      <SearchBar
        showFilterIcon
        onChangeText={handleSearch}
        value={search}
        onFilterApply={() => setFilterModal(true)}
      />
      {loading ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color={COLOR.primary} />
        </View>
      ) : (
        <FlatList
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingHorizontal: 16, marginBottom: 30}}
          data={product}
          keyExtractor={item => item._id.toString()}
          renderItem={({item}) => {
            return (
              <View
                style={{
                  width: Dimensions.get('screen').width / 2 - 24,
                  marginRight: 16,
                  paddingBottom: 16,
                }}>
                <ProductItem item={item} />
              </View>
            );
          }}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.1}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={
            !loading ? (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 50,
                }}>
                <Text>No products found</Text>
              </View>
            ) : null
          }
        />
      )}
      {filterModal && (
        <CategoryBar
          open={filterModal}
          onClose={() => setFilterModal(false)}
          item={category}
          onApply={handleApplyCategory}
          categoryId={categoryId}
        />
      )}
      {SubstituteItem?.data.length > 0 && (
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.bottomBarBox1}
            onPress={() => setSubstitutionItemModal(true)}>
            <Text style={styles.bottomBarTitle}>
              {SubstituteItem?.data.length} item selected
            </Text>
            <Ionicons name="chevron-up" color={COLOR.primary} size={20} />
          </TouchableOpacity>
          <PrimaryButton
            title="Swap Request"
            onPress={() => setFormModal(true)}
          />
        </View>
      )}
      {substitutionItemModal && (
        <ItemModal
          item={SubstituteItem?.data}
          open={substitutionItemModal}
          onClose={() => setSubstitutionItemModal(false)}
          onDelete={(val: any) => dispatch(deleteSubtitution(val))}
          onSubmit={() => {
            setSubstitutionItemModal(false);
            setFormModal(true);
          }}
        />
      )}

      {/* Confirmation Modal for Back Navigation */}
      <ConfirmationModal
        visible={confirmBackModal}
        title="Unsaved Changes"
        message="You have selected substitution items. Are you sure you want to go back? Your selections will be lost."
        onConfirm={handleConfirmGoBack}
        onCancel={handleCancelGoBack}
        confirmText="Yes, Go Back"
        cancelText="Stay Here"
      />
      {formModal && (
        <FormModal
          open={formModal}
          onClose={() => {
            setErrorMessage('');
            setFormModal(false);
          }}
          onSubmit={(val: any) => onSubmit(val)}
          loading={loading2}
          errorMessage={errorMessage}
          quantity={route?.params?.item?.quantity}
        />
      )}
      <ToastModal
        visible={sucessModal}
        onClose={() => setSucessModal(false)}
        type={toastType}
        message={message}
        duration={3000}
      />
    </View>
  );
};

export default SubstituteScreen;
