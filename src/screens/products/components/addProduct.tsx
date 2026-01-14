import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {launchImageLibrary} from 'react-native-image-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import InputBox from '../../../components/inputBox';
import Button from '../../../components/button';
import {GET, POST, COMPRESS_IMAGE} from '../../../utils/apiCalls';
import API from '../../../config/api';
import COLOR from '../../../config/colors';
import FONTS from '../../../config/fonts';
import DatabaseService from '../../../services/database';
import NetworkService from '../../../services/networkService';
import SyncService from '../../../services/syncService';

interface SubCategory {
  _id: number;
  id?: number;
  name: string;
}

interface Category {
  id: number;
  name: string;
  image?: string;
  sub_categories?: SubCategory[];
}

const AddProduct = () => {
  const navigation = useNavigation();

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [brand, setBrand] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [retailPrice, setRetailPrice] = useState('');
  const [units, setUnits] = useState('');
  const [weight, setWeight] = useState('');
  const [specifications, setSpecifications] = useState('');

  // Category state
  const [categories, setCategories] = useState<Category[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<number | null>(null);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showSubCategoryPicker, setShowSubCategoryPicker] = useState(false);

  // Status
  const [status, setStatus] = useState(true); // true = available
  const [bulkOrder, setBulkOrder] = useState(false);

  // Images
  const [coverImage, setCoverImage] = useState<any>(null);
  const [additionalImages, setAdditionalImages] = useState<any[]>([]);

  // Loading states
  const [loading, setLoading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [uploadingImages, setUploadingImages] = useState(false);

  // Errors
  const [errors, setErrors] = useState<any>({});

  // Network state
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    initializeDatabase();
    checkNetworkStatus();
    fetchCategories();
    
    // Subscribe to network changes
    const unsubscribe = NetworkService.subscribe(state => {
      setIsOnline(state.isConnected && state.isInternetReachable === true);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const initializeDatabase = async () => {
    try {
      await DatabaseService.initDatabase();
    } catch (error) {
      console.error('Error initializing database:', error);
    }
  };

  const checkNetworkStatus = async () => {
    const connected = await NetworkService.isConnected();
    setIsOnline(connected);
  };

  useEffect(() => {
    if (selectedCategory) {
      const category = categories.find(c => c.id === selectedCategory);
      setSubCategories(category?.sub_categories || []);
      setSelectedSubCategory(null);
    }
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      setLoadingCategories(true);
      const connected = await NetworkService.isConnected();

      if (connected) {
        // Try to fetch from API
        const response: any = await GET(API.CATEGORY, null);
        console.log('Categories response:', response);
        if (response?.status && response?.data) {
          const categoriesData = Array.isArray(response.data) ? response.data : [];
          setCategories(categoriesData);
          // Cache categories for offline use
          await DatabaseService.cacheCategories(categoriesData);
          console.log('Categories loaded from API:', categoriesData.length);
        } else {
          console.log('Failed to load categories from API, trying cache...');
          // Fallback to cache
          await loadCachedCategories();
        }
      } else {
        // Load from cache when offline
        console.log('Offline mode: Loading categories from cache...');
        await loadCachedCategories();
      }
    } catch (error) {
      console.log('Error fetching categories:', error);
      // Fallback to cache on error
      await loadCachedCategories();
    } finally {
      setLoadingCategories(false);
    }
  };

  const loadCachedCategories = async () => {
    try {
      const cachedCategories = await DatabaseService.getCachedCategories();
      if (cachedCategories.length > 0) {
        setCategories(cachedCategories);
        console.log('Categories loaded from cache:', cachedCategories.length);
      } else {
        setCategories([]);
        console.log('No cached categories found');
      }
    } catch (error) {
      console.error('Error loading cached categories:', error);
      setCategories([]);
    }
  };

  // Proactively cache categories when they are loaded
  useEffect(() => {
    if (categories.length > 0) {
      ensureCategoriesCached();
    }
  }, [categories]);

  const pickImage = async (isCover: boolean) => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 0.8,
        maxWidth: 1024,
        maxHeight: 1024,
      });

      if (result.assets && result.assets[0]) {
        const image = result.assets[0];
        if (isCover) {
          setCoverImage(image);
        } else {
          setAdditionalImages(prev => [...prev, image]);
        }
      }
    } catch (error) {
      console.log('Error picking image:', error);
    }
  };

  const removeAdditionalImage = (index: number) => {
    setAdditionalImages(prev => prev.filter((_, i) => i !== index));
  };

  // Upload image and return the FULL response object (not just URL)
  // This matches web behavior where coverImage.url contains the full upload response
  const uploadImage = async (image: any): Promise<any | null> => {
    try {
      const imageUri = image.uri || image.path;
      const imageType = image.type || image.mime || 'image/jpeg';
      const imageName = image.fileName || image.name || `image_${Date.now()}.jpg`;

      if (!imageUri) {
        console.log('No image URI found');
        return null;
      }

      const formData = new FormData();
      formData.append('file', {
        uri: imageUri,
        type: imageType,
        name: imageName,
      } as any);

      console.log('Uploading image:', {uri: imageUri, type: imageType, name: imageName});

      const response: any = await COMPRESS_IMAGE(formData);
      console.log('Upload response:', response);

      // Return the full response object with Location (matching web's COMPRESS_IMAGE)
      if (response?.status && response?.Location) {
        return {
          ...response,
          url: response.Location,
          status: true,
        };
      }

      console.log('Upload failed:', response?.message);
      return null;
    } catch (error) {
      console.log('Error uploading image:', error);
      return null;
    }
  };

  const validateForm = () => {
    const newErrors: any = {};

    if (!name.trim()) newErrors.name = 'Product name is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (!selectedCategory) newErrors.category = 'Category is required';
    if (!selectedSubCategory) newErrors.subCategory = 'Subcategory is required';
    if (!brand.trim()) newErrors.brand = 'Brand is required';
    if (!manufacturer.trim()) newErrors.manufacturer = 'Manufacturer is required';
    if (!purchasePrice || isNaN(Number(purchasePrice))) newErrors.purchasePrice = 'Valid purchase price is required';
    if (!retailPrice || isNaN(Number(retailPrice))) newErrors.retailPrice = 'Valid retail price is required';
    if (!units || isNaN(Number(units))) newErrors.units = 'Valid units count is required';
    if (!weight || isNaN(Number(weight))) newErrors.weight = 'Valid weight is required';
    if (!coverImage) newErrors.coverImage = 'Cover image is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill in all required fields.');
      return;
    }

    const connected = await NetworkService.isConnected();

    try {
      setLoading(true);

      // Generate random barcode and SKU (minimum 10 characters as per server validation)
      const timestamp = Date.now().toString();
      const random = Math.random().toString(36).substring(2, 6).toUpperCase();
      const randomBarcode = `${timestamp.slice(-10)}${Math.floor(Math.random() * 100).toString().padStart(2, '0')}`;
      const randomSku = `SKU${timestamp.slice(-6)}${random}`;
      const localId = `local_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

      if (connected) {
        // Online mode: Upload images and create product via API
        setUploadingImages(true);

        // Upload cover image
        console.log('Starting cover image upload...');
        const coverImageUpload = await uploadImage(coverImage);

        if (!coverImageUpload || !coverImageUpload.Location) {
          Alert.alert('Error', 'Failed to upload cover image. Please try again.');
          setLoading(false);
          setUploadingImages(false);
          return;
        }

        console.log('Cover image uploaded:', coverImageUpload);

        // Build cover image object
        const coverImageData = {
          id: Date.now(),
          file: null,
          url: coverImageUpload,
        };

        // Upload additional images
        const imagesArray: any[] = [{
          id: Date.now(),
          file: null,
          url: coverImageUpload,
        }];

        for (let i = 0; i < additionalImages.length; i++) {
          console.log(`Uploading additional image ${i + 1}/${additionalImages.length}...`);
          const uploadResult = await uploadImage(additionalImages[i]);
          if (uploadResult) {
            imagesArray.push({
              id: Date.now() + i + 1,
              file: null,
              url: uploadResult,
            });
          }
        }

        setUploadingImages(false);

        // Build information object
        const information: any = {
          name: name.trim(),
          description: description.trim(),
          category: Number(selectedCategory),
          subCategory: Number(selectedSubCategory),
          brand: brand.trim(),
          manufacture: manufacturer.trim(),
          bar_code: randomBarcode,
          sku: randomSku,
          purchase_rate: Number(purchasePrice),
          retail_rate: Number(retailPrice),
          unit: Number(units),
          units: Number(units),
          product_weight: Number(weight) || 0.1,
          bulk_order: bulkOrder ? 'accept' : 'notaccept',
          status: status ? 'available' : 'notavailable',
          specifications: specifications.trim() || '',
        };

        information.image = imagesArray[0]?.url;

        // Prepare product data
        const productData = {
          information: information,
          images: imagesArray,
          variants: [],
          coverImage: coverImageData,
          product_video: null,
        };

        console.log('Creating product with data:', JSON.stringify(productData, null, 2));

        // Create product via API
        const response: any = await POST(API.PRODUCTS_CREATE, productData);
        console.log('Create product response:', response);

        if (response?.status) {
          Alert.alert('Success', 'Product created successfully!', [
            {text: 'OK', onPress: () => navigation.goBack()},
          ]);
        } else {
          Alert.alert('Error', response?.message || 'Failed to create product. Please try again.');
        }
      } else {
        // Offline mode: Save to SQLite
        console.log('Offline mode: Saving product to local database...');

        // Ensure categories are cached before saving product
        await ensureCategoriesCached();

        // Store images as local URIs (they'll be uploaded when syncing)
        const coverImageUri = coverImage.uri || coverImage.path;
        const additionalImageUris = additionalImages.map(img => img.uri || img.path);

        // Get category and subcategory names
        const categoryName = getCategoryName();
        const subcategoryName = getSubCategoryName();

        // Build product data for offline storage
        const offlineProduct = {
          local_id: localId,
          name: name.trim(),
          description: description.trim(),
          category: Number(selectedCategory),
          category_name: categoryName,
          subCategory: Number(selectedSubCategory),
          subcategory_name: subcategoryName,
          brand: brand.trim(),
          manufacture: manufacturer.trim(),
          bar_code: randomBarcode,
          sku: randomSku,
          purchase_rate: Number(purchasePrice),
          retail_rate: Number(retailPrice),
          unit: Number(units),
          units: Number(units),
          product_weight: Number(weight) || 0.1,
          bulk_order: bulkOrder ? 'accept' : 'notaccept',
          status: status ? 'available' : 'notavailable',
          specifications: specifications.trim() || '',
          image: coverImageUri,
          coverImage: JSON.stringify({uri: coverImageUri, local: true}),
          images: JSON.stringify([
            {uri: coverImageUri, local: true},
            ...additionalImageUris.map(uri => ({uri, local: true})),
          ]),
        };

        // Save to SQLite
        await DatabaseService.saveOfflineProduct(offlineProduct);

        Alert.alert(
          'Product Saved Offline',
          'Your product has been saved locally and will be synced when you reconnect to the internet.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Reset form
                setName('');
                setDescription('');
                setBrand('');
                setManufacturer('');
                setPurchasePrice('');
                setRetailPrice('');
                setUnits('');
                setWeight('');
                setSpecifications('');
                setSelectedCategory(null);
                setSelectedSubCategory(null);
                setCoverImage(null);
                setAdditionalImages([]);
                setStatus(true);
                setBulkOrder(false);
              },
            },
          ]
        );
      }
    } catch (error: any) {
      console.log('Error creating product:', error);
      Alert.alert('Error', error?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
      setUploadingImages(false);
    }
  };

  const getCategoryName = () => {
    const cat = categories.find(c => c.id === selectedCategory);
    return cat?.name || 'Select Category';
  };

  const getSubCategoryName = () => {
    const subCat = subCategories.find(s => (s._id || s.id) === selectedSubCategory);
    return subCat?.name || 'Select Subcategory';
  };

  const ensureCategoriesCached = async () => {
    try {
      // Check if categories are already cached
      const cachedCategories = await DatabaseService.getCachedCategories();

      if (cachedCategories.length === 0 && categories.length > 0) {
        // Cache current categories if not already cached
        console.log('Caching categories for offline use...');
        await DatabaseService.cacheCategories(categories);
      } else if (cachedCategories.length > 0 && categories.length > 0) {
        // Update cache if current categories are different
        const needsUpdate = categories.some(cat =>
          !cachedCategories.find(cached => cached.id === cat.id)
        );

        if (needsUpdate) {
          console.log('Updating cached categories...');
          await DatabaseService.cacheCategories(categories);
        }
      }
    } catch (error) {
      console.error('Error ensuring categories cached:', error);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      enabled>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{paddingBottom: 250}}
        bounces={false}>

        {/* Network Status Indicator */}
        {!isOnline && (
          <View style={styles.offlineBanner}>
            <Ionicons name="cloud-offline-outline" size={20} color="#fff" />
            <Text style={styles.offlineText}>
              You're offline. Products will be saved locally and synced when you reconnect.
            </Text>
          </View>
        )}

        {/* Product Details Section */}
        <Text style={styles.sectionTitle}>Product Details</Text>

        <InputBox
          label="Product Name *"
          placeholder="Enter product name"
          value={name}
          onChangeText={setName}
          error={errors.name}
          maxLength={200}
        />

        <InputBox
          label="Description *"
          placeholder="Enter product description"
          value={description}
          onChangeText={setDescription}
          error={errors.description}
          rows={4}
          maxLength={500}
        />

        {/* Category Selection */}
        <Text style={styles.label}>Category *</Text>
        <TouchableOpacity
          style={styles.pickerButton}
          onPress={() => setShowCategoryPicker(!showCategoryPicker)}>
          <Text style={styles.pickerText}>{getCategoryName()}</Text>
          <Ionicons name="chevron-down" size={20} color="#666" />
        </TouchableOpacity>
        {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}

        {showCategoryPicker && (
          <View style={styles.pickerDropdown}>
            {loadingCategories ? (
              <ActivityIndicator color={COLOR.primary} />
            ) : (
              <ScrollView style={{maxHeight: 200}} nestedScrollEnabled>
                {categories.map(cat => (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.pickerItem,
                      selectedCategory === cat.id && styles.pickerItemSelected,
                    ]}
                    onPress={() => {
                      setSelectedCategory(cat.id);
                      setShowCategoryPicker(false);
                    }}>
                    <Text style={styles.pickerItemText}>{cat.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>
        )}

        {/* Subcategory Selection */}
        <Text style={styles.label}>Subcategory *</Text>
        <TouchableOpacity
          style={[styles.pickerButton, !selectedCategory && styles.disabledPicker]}
          onPress={() => selectedCategory && setShowSubCategoryPicker(!showSubCategoryPicker)}
          disabled={!selectedCategory}>
          <Text style={styles.pickerText}>{getSubCategoryName()}</Text>
          <Ionicons name="chevron-down" size={20} color="#666" />
        </TouchableOpacity>
        {errors.subCategory && <Text style={styles.errorText}>{errors.subCategory}</Text>}

        {showSubCategoryPicker && subCategories.length > 0 && (
          <View style={styles.pickerDropdown}>
            <ScrollView style={{maxHeight: 200}} nestedScrollEnabled>
              {subCategories.map((subCat, index) => {
                const subCatId = subCat._id || subCat.id;
                return (
                  <TouchableOpacity
                    key={subCatId || index}
                    style={[
                      styles.pickerItem,
                      selectedSubCategory === subCatId && styles.pickerItemSelected,
                    ]}
                    onPress={() => {
                      setSelectedSubCategory(subCatId);
                      setShowSubCategoryPicker(false);
                    }}>
                    <Text style={styles.pickerItemText}>{subCat.name}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

        <InputBox
          label="Brand *"
          placeholder="Enter brand name"
          value={brand}
          onChangeText={setBrand}
          error={errors.brand}
          maxLength={200}
        />

        <InputBox
          label="Manufacturer *"
          placeholder="Enter manufacturer name"
          value={manufacturer}
          onChangeText={setManufacturer}
          error={errors.manufacturer}
          maxLength={200}
        />

        {/* Pricing Section */}
        <Text style={styles.sectionTitle}>Pricing</Text>

        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <InputBox
              label="Purchase Price *"
              placeholder="0.00"
              value={purchasePrice}
              onChangeText={setPurchasePrice}
              error={errors.purchasePrice}
              type="numeric"
            />
          </View>
          <View style={styles.halfWidth}>
            <InputBox
              label="Retail Price *"
              placeholder="0.00"
              value={retailPrice}
              onChangeText={setRetailPrice}
              error={errors.retailPrice}
              type="numeric"
            />
          </View>
        </View>

        {/* Inventory Section */}
        <Text style={styles.sectionTitle}>Inventory</Text>

        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <InputBox
              label="Available Units *"
              placeholder="0"
              value={units}
              onChangeText={setUnits}
              error={errors.units}
              type="numeric"
            />
          </View>
          <View style={styles.halfWidth}>
            <InputBox
              label="Weight (kg) *"
              placeholder="0.00"
              value={weight}
              onChangeText={setWeight}
              error={errors.weight}
              type="numeric"
            />
          </View>
        </View>

        {/* Status Section */}
        <Text style={styles.sectionTitle}>Status</Text>

        <View style={styles.statusRow}>
          <TouchableOpacity
            style={[styles.statusButton, status && styles.statusButtonActive]}
            onPress={() => setStatus(true)}>
            <Ionicons
              name={status ? 'checkmark-circle' : 'ellipse-outline'}
              size={20}
              color={status ? COLOR.primary : '#666'}
            />
            <Text style={[styles.statusText, status && styles.statusTextActive]}>
              Available
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statusButton, !status && styles.statusButtonActive]}
            onPress={() => setStatus(false)}>
            <Ionicons
              name={!status ? 'checkmark-circle' : 'ellipse-outline'}
              size={20}
              color={!status ? COLOR.primary : '#666'}
            />
            <Text style={[styles.statusText, !status && styles.statusTextActive]}>
              Not Available
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusRow}>
          <TouchableOpacity
            style={[styles.statusButton, bulkOrder && styles.statusButtonActive]}
            onPress={() => setBulkOrder(!bulkOrder)}>
            <Ionicons
              name={bulkOrder ? 'checkmark-circle' : 'ellipse-outline'}
              size={20}
              color={bulkOrder ? COLOR.primary : '#666'}
            />
            <Text style={[styles.statusText, bulkOrder && styles.statusTextActive]}>
              Accept Bulk Orders
            </Text>
          </TouchableOpacity>
        </View>

        {/* Specifications */}
        <InputBox
          label="Specifications (Optional)"
          placeholder="Enter product specifications"
          value={specifications}
          onChangeText={setSpecifications}
          rows={3}
        />

        {/* Images Section */}
        <Text style={styles.sectionTitle}>Images</Text>

        {/* Cover Image */}
        <Text style={styles.label}>Cover Image *</Text>
        <TouchableOpacity
          style={styles.imagePickerButton}
          onPress={() => pickImage(true)}>
          {coverImage ? (
            <Image source={{uri: coverImage.uri}} style={styles.coverImagePreview} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="camera-outline" size={40} color="#999" />
              <Text style={styles.imagePlaceholderText}>Add Cover Image</Text>
            </View>
          )}
        </TouchableOpacity>
        {errors.coverImage && <Text style={styles.errorText}>{errors.coverImage}</Text>}

        {/* Additional Images */}
        <Text style={styles.label}>Additional Images (Optional)</Text>
        <View style={styles.additionalImagesContainer}>
          {additionalImages.map((img, index) => (
            <View key={index} style={styles.additionalImageWrapper}>
              <Image source={{uri: img.uri}} style={styles.additionalImage} />
              <TouchableOpacity
                style={styles.removeImageButton}
                onPress={() => removeAdditionalImage(index)}>
                <Ionicons name="close-circle" size={24} color="red" />
              </TouchableOpacity>
            </View>
          ))}
          {additionalImages.length < 5 && (
            <TouchableOpacity
              style={styles.addImageButton}
              onPress={() => pickImage(false)}>
              <Ionicons name="add" size={30} color="#999" />
            </TouchableOpacity>
          )}
        </View>

        {/* Submit Button */}
        <View style={styles.submitContainer}>
          {uploadingImages && (
            <View style={styles.uploadingContainer}>
              <ActivityIndicator color={COLOR.primary} />
              <Text style={styles.uploadingText}>Uploading images...</Text>
            </View>
          )}
          <Button
            text={loading ? 'Creating Product...' : 'Create Product'}
            loading={loading}
            onPress={handleSubmit}
          />
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: FONTS.Bold,
    color: COLOR.primary,
    marginTop: 20,
    marginBottom: 10,
  },
  label: {
    fontFamily: FONTS.SemiBold,
    color: '#000',
    fontSize: 13,
    marginLeft: 5,
    marginBottom: 5,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  halfWidth: {
    flex: 1,
  },
  pickerButton: {
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  disabledPicker: {
    backgroundColor: COLOR.grey1,
    opacity: 0.7,
  },
  pickerText: {
    fontFamily: FONTS.Medium,
    fontSize: 16,
    color: '#000',
  },
  pickerDropdown: {
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    marginTop: 5,
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  pickerItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.grey1,
  },
  pickerItemSelected: {
    backgroundColor: COLOR.grey1,
  },
  pickerItemText: {
    fontFamily: FONTS.Medium,
    fontSize: 15,
    color: '#000',
  },
  errorText: {
    color: 'red',
    fontFamily: FONTS.Medium,
    fontSize: 12,
    marginTop: 2,
    marginLeft: 5,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    gap: 8,
  },
  statusButtonActive: {
    borderColor: COLOR.primary,
    backgroundColor: `${COLOR.primary}10`,
  },
  statusText: {
    fontFamily: FONTS.Medium,
    fontSize: 14,
    color: '#666',
  },
  statusTextActive: {
    color: COLOR.primary,
  },
  imagePickerButton: {
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  imagePlaceholder: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderText: {
    fontFamily: FONTS.Medium,
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  coverImagePreview: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  additionalImagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  additionalImageWrapper: {
    position: 'relative',
  },
  additionalImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  addImageButton: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: COLOR.grey4,
    borderRadius: 8,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitContainer: {
    marginTop: 30,
    marginBottom: 20,
    paddingTop: 10,
  },
  uploadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    gap: 10,
  },
  uploadingText: {
    fontFamily: FONTS.Medium,
    fontSize: 14,
    color: '#666',
  },
  offlineBanner: {
    backgroundColor: '#ff9800',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 8,
    marginBottom: 16,
  },
  offlineText: {
    fontFamily: FONTS.Medium,
    fontSize: 13,
    color: '#fff',
    flex: 1,
  },
});

export default AddProduct;
