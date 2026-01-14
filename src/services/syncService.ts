import DatabaseService, { OfflineProduct } from './database';
import NetworkService from './networkService';
import { POST, COMPRESS_IMAGE } from '../utils/apiCalls';
import API from '../config/api';

class SyncService {
    private isSyncing: boolean = false;

    async syncOfflineProducts(): Promise<{ success: number; failed: number }> {
        if (this.isSyncing) {
            console.log('⏳ Sync already in progress...');
            return { success: 0, failed: 0 };
        }

        const isConnected = await NetworkService.isConnected();
        if (!isConnected) {
            console.log('❌ No network connection. Cannot sync.');
            return { success: 0, failed: 0 };
        }

        this.isSyncing = true;
        let successCount = 0;
        let failedCount = 0;

        try {
            const offlineProducts = await DatabaseService.getOfflineProducts(true);

            if (offlineProducts.length === 0) {
                console.log('✅ No offline products to sync');
                this.isSyncing = false;
                return { success: 0, failed: 0 };
            }

            console.log(`🔄 Starting sync for ${offlineProducts.length} products...`);

            for (const product of offlineProducts) {
                try {
                    await this.syncSingleProduct(product);
                    successCount++;
                } catch (error) {
                    console.error(`❌ Failed to sync product ${product.local_id}:`, error);
                    failedCount++;
                }
            }

            console.log(`✅ Sync completed: ${successCount} succeeded, ${failedCount} failed`);
        } catch (error) {
            console.error('❌ Sync error:', error);
        } finally {
            this.isSyncing = false;
        }

        return { success: successCount, failed: failedCount };
    }

    private async syncSingleProduct(product: OfflineProduct): Promise<void> {
        try {
            // Parse images from JSON string
            let imagesArray: any[] = [];
            let coverImageData: any = null;

            try {
                const parsedImages = product.images ? JSON.parse(product.images) : [];
                const parsedCoverImage = product.coverImage ? JSON.parse(product.coverImage) : null;

                // Check if images are local (need to upload)
                if (parsedCoverImage?.local && parsedCoverImage?.uri) {
                    // Upload cover image
                    console.log(`📤 Uploading cover image for ${product.local_id}...`);
                    const formData = new FormData();
                    formData.append('file', {
                        uri: parsedCoverImage.uri,
                        type: 'image/jpeg',
                        name: `cover_${product.local_id}.jpg`,
                    } as any);

                    const uploadResult: any = await COMPRESS_IMAGE(formData);
                    if (uploadResult?.status && uploadResult?.Location) {
                        coverImageData = {
                            id: Date.now(),
                            file: null,
                            url: uploadResult,
                        };
                    } else {
                        throw new Error('Failed to upload cover image');
                    }
                } else {
                    coverImageData = parsedCoverImage;
                }

                // Upload additional images if they're local
                if (Array.isArray(parsedImages)) {
                    for (const img of parsedImages) {
                        if (img?.local && img?.uri) {
                            console.log(`📤 Uploading additional image for ${product.local_id}...`);
                            const formData = new FormData();
                            formData.append('file', {
                                uri: img.uri,
                                type: 'image/jpeg',
                                name: `img_${Date.now()}.jpg`,
                            } as any);

                            const uploadResult: any = await COMPRESS_IMAGE(formData);
                            if (uploadResult?.status && uploadResult?.Location) {
                                imagesArray.push({
                                    id: Date.now(),
                                    file: null,
                                    url: uploadResult,
                                });
                            }
                        } else {
                            imagesArray.push(img);
                        }
                    }
                }
            } catch (e) {
                console.log('⚠️ Error parsing/uploading images:', e);
                // Continue with empty images if parsing fails
            }

            // Build product data matching the API structure
            const information: any = {
                name: product.name,
                description: product.description,
                category: product.category,
                subCategory: product.subCategory,
                brand: product.brand,
                manufacture: product.manufacture,
                bar_code: product.bar_code,
                sku: product.sku,
                purchase_rate: product.purchase_rate,
                retail_rate: product.retail_rate,
                unit: product.unit,
                units: product.units,
                product_weight: product.product_weight,
                bulk_order: product.bulk_order,
                status: product.status,
                specifications: product.specifications || '',
            };

            // Set image field (use cover image URL if available)
            if (coverImageData?.url) {
                information.image = coverImageData.url;
            } else if (product.image) {
                try {
                    const imageData = typeof product.image === 'string' ? JSON.parse(product.image) : product.image;
                    information.image = imageData;
                } catch (e) {
                    information.image = product.image;
                }
            }

            // Ensure cover image is first in images array
            if (coverImageData && !imagesArray.find(img => img.url === coverImageData.url)) {
                imagesArray.unshift({
                    id: Date.now(),
                    file: null,
                    url: coverImageData.url,
                });
            }

            // Prepare product data
            const productData = {
                information: information,
                images: imagesArray,
                variants: [],
                coverImage: coverImageData,
                product_video: null,
            };

            // Submit to API
            const response: any = await POST(API.PRODUCTS_CREATE, productData);

            if (response?.status) {
                // Mark as synced
                await DatabaseService.markProductAsSynced(product.local_id);
                console.log(`✅ Product ${product.local_id} synced successfully`);
            } else {
                throw new Error(response?.message || 'API returned error');
            }
        } catch (error) {
            console.error(`❌ Error syncing product ${product.local_id}:`, error);
            throw error;
        }
    }

    async syncOnNetworkAvailable(): Promise<void> {
        const unsubscribe = NetworkService.subscribe(async state => {
            if (state.isConnected && state.isInternetReachable) {
                console.log('🌐 Network available. Starting sync...');
                await this.syncOfflineProducts();
            }
        });

        // Also try to sync immediately if network is available
        const isConnected = await NetworkService.isConnected();
        if (isConnected) {
            await this.syncOfflineProducts();
        }
    }

    getSyncStatus(): boolean {
        return this.isSyncing;
    }
}

export default new SyncService();

