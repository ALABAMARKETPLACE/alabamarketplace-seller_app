import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

// Enable promise-based API
SQLite.DEBUG(true);
SQLite.enablePromise(true);

const DATABASE_NAME = 'alaba_seller.db';
const DATABASE_VERSION = '1.0';
const DATABASE_DISPLAY_NAME = 'Alaba Seller Database';
const DATABASE_SIZE = 200000;

export interface OfflineProduct {
    id?: number;
    local_id: string;
    name: string;
    description: string;
    category: number;
    category_name: string;
    subCategory: number;
    subcategory_name: string;
    brand: string;
    manufacture: string;
    bar_code: string;
    sku: string;
    purchase_rate: number;
    retail_rate: number;
    unit: number;
    units: number;
    product_weight: number;
    bulk_order: string;
    status: string;
    specifications: string;
    image: string;
    coverImage: string;
    images: string; // JSON stringified array
    synced: number; // 0 = not synced, 1 = synced
    created_at: string;
    updated_at: string;
}

export interface Category {
    id: number;
    name: string;
    image?: string;
    sub_categories?: string; // JSON stringified array
    cached_at: string;
}

class DatabaseService {
    private db: SQLiteDatabase | null = null;

    async initDatabase(): Promise<void> {
        try {
            this.db = await SQLite.openDatabase({
                name: DATABASE_NAME,
                location: 'default',
            });

            await this.createTables();
            console.log('✅ Database initialized successfully');
        } catch (error) {
            console.error('❌ Database initialization error:', error);
            throw error;
        }
    }

    private async createTables(): Promise<void> {
        if (!this.db) {
            throw new Error('Database not initialized');
        }

        // Products table
        await this.db.executeSql(`
      CREATE TABLE IF NOT EXISTS offline_products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        local_id TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        category INTEGER NOT NULL,
        category_name TEXT NOT NULL,
        subCategory INTEGER NOT NULL,
        subcategory_name TEXT NOT NULL,
        brand TEXT NOT NULL,
        manufacture TEXT NOT NULL,
        bar_code TEXT NOT NULL,
        sku TEXT NOT NULL,
        purchase_rate REAL NOT NULL,
        retail_rate REAL NOT NULL,
        unit INTEGER NOT NULL,
        units INTEGER NOT NULL,
        product_weight REAL NOT NULL,
        bulk_order TEXT NOT NULL,
        status TEXT NOT NULL,
        specifications TEXT,
        image TEXT,
        coverImage TEXT,
        images TEXT,
        synced INTEGER DEFAULT 0,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now'))
      )
    `);

        // Migration: Add category_name and subcategory_name columns if they don't exist
        await this.migrateDatabase();

        // Categories cache table
        await this.db.executeSql(`
      CREATE TABLE IF NOT EXISTS categories_cache (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        image TEXT,
        sub_categories TEXT,
        cached_at TEXT DEFAULT (datetime('now'))
      )
    `);

        console.log('✅ Database tables created successfully');
    }

    private async migrateDatabase(): Promise<void> {
        if (!this.db) {
            return;
        }

        try {
            // Check if category_name column exists
            const tableInfo = await this.db.executeSql(
                'PRAGMA table_info(offline_products)'
            );

            const columns = [];
            for (let i = 0; i < tableInfo[0].rows.length; i++) {
                columns.push(tableInfo[0].rows.item(i).name);
            }

            // Add category_name if it doesn't exist
            if (!columns.includes('category_name')) {
                console.log('🔄 Adding category_name column...');
                await this.db.executeSql(
                    `ALTER TABLE offline_products ADD COLUMN category_name TEXT DEFAULT ''`
                );
                console.log('✅ Added category_name column');
            }

            // Add subcategory_name if it doesn't exist
            if (!columns.includes('subcategory_name')) {
                console.log('🔄 Adding subcategory_name column...');
                await this.db.executeSql(
                    `ALTER TABLE offline_products ADD COLUMN subcategory_name TEXT DEFAULT ''`
                );
                console.log('✅ Added subcategory_name column');
            }

            // Populate missing category/subcategory names from cache
            await this.populateMissingCategoryNames();
        } catch (error) {
            console.error('⚠️ Migration error:', error);
            // Don't throw - allow app to continue even if migration fails
        }
    }

    private async populateMissingCategoryNames(): Promise<void> {
        if (!this.db) {
            return;
        }

        try {
            // Get products with empty category names
            const productsResult = await this.db.executeSql(
                `SELECT id, category, subCategory FROM offline_products
                 WHERE category_name = '' OR subcategory_name = ''`
            );

            if (productsResult[0].rows.length === 0) {
                return;
            }

            console.log(`🔄 Populating category names for ${productsResult[0].rows.length} products...`);

            // Get cached categories
            const categoriesResult = await this.db.executeSql(
                'SELECT * FROM categories_cache'
            );

            const categoriesMap = new Map();
            for (let i = 0; i < categoriesResult[0].rows.length; i++) {
                const cat = categoriesResult[0].rows.item(i);
                categoriesMap.set(cat.id, {
                    name: cat.name,
                    sub_categories: cat.sub_categories ? JSON.parse(cat.sub_categories) : [],
                });
            }

            // Update each product
            for (let i = 0; i < productsResult[0].rows.length; i++) {
                const product = productsResult[0].rows.item(i);
                const category = categoriesMap.get(product.category);

                if (category) {
                    let subcategoryName = '';
                    const subcategory = category.sub_categories.find(
                        (sc: any) => (sc._id || sc.id) === product.subCategory
                    );
                    if (subcategory) {
                        subcategoryName = subcategory.name;
                    }

                    await this.db.executeSql(
                        `UPDATE offline_products
                         SET category_name = ?, subcategory_name = ?
                         WHERE id = ?`,
                        [category.name, subcategoryName, product.id]
                    );
                }
            }

            console.log('✅ Category names populated successfully');
        } catch (error) {
            console.error('⚠️ Error populating category names:', error);
        }
    }

    // Product operations
    async saveOfflineProduct(product: Omit<OfflineProduct, 'id' | 'created_at' | 'updated_at' | 'synced'>): Promise<number> {
        if (!this.db) {
            await this.initDatabase();
        }

        try {
            const result = await this.db!.executeSql(
                `INSERT INTO offline_products (
          local_id, name, description, category, category_name, subCategory, subcategory_name,
          brand, manufacture, bar_code, sku, purchase_rate, retail_rate, unit, units,
          product_weight, bulk_order, status, specifications, image, coverImage, images, synced
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`,
                [
                    product.local_id,
                    product.name,
                    product.description,
                    product.category,
                    product.category_name,
                    product.subCategory,
                    product.subcategory_name,
                    product.brand,
                    product.manufacture,
                    product.bar_code,
                    product.sku,
                    product.purchase_rate,
                    product.retail_rate,
                    product.unit,
                    product.units,
                    product.product_weight,
                    product.bulk_order,
                    product.status,
                    product.specifications || '',
                    product.image || '',
                    product.coverImage || '',
                    product.images || '[]',
                ]
            );

            const insertId = result[0].insertId;
            console.log('✅ Product saved offline with ID:', insertId);
            return insertId;
        } catch (error) {
            console.error('❌ Error saving offline product:', error);
            throw error;
        }
    }

    async getOfflineProducts(unsyncedOnly: boolean = false): Promise<OfflineProduct[]> {
        if (!this.db) {
            await this.initDatabase();
        }

        try {
            const query = unsyncedOnly
                ? 'SELECT * FROM offline_products WHERE synced = 0 ORDER BY created_at DESC'
                : 'SELECT * FROM offline_products ORDER BY created_at DESC';

            const results = await this.db!.executeSql(query);
            const products: OfflineProduct[] = [];

            if (results[0].rows.length > 0) {
                for (let i = 0; i < results[0].rows.length; i++) {
                    products.push(results[0].rows.item(i));
                }
            }

            return products;
        } catch (error) {
            console.error('❌ Error fetching offline products:', error);
            return [];
        }
    }

    async markProductAsSynced(localId: string): Promise<void> {
        if (!this.db) {
            await this.initDatabase();
        }

        try {
            await this.db!.executeSql(
                'UPDATE offline_products SET synced = 1, updated_at = datetime("now") WHERE local_id = ?',
                [localId]
            );
            console.log('✅ Product marked as synced:', localId);
        } catch (error) {
            console.error('❌ Error marking product as synced:', error);
            throw error;
        }
    }

    async deleteOfflineProduct(localId: string): Promise<void> {
        if (!this.db) {
            await this.initDatabase();
        }

        try {
            await this.db!.executeSql('DELETE FROM offline_products WHERE local_id = ?', [localId]);
            console.log('✅ Offline product deleted:', localId);
        } catch (error) {
            console.error('❌ Error deleting offline product:', error);
            throw error;
        }
    }

    // Category cache operations
    async cacheCategories(categories: any[]): Promise<void> {
        if (!this.db) {
            await this.initDatabase();
        }

        try {
            // Clear existing cache
            await this.db!.executeSql('DELETE FROM categories_cache');

            // Insert new categories
            for (const category of categories) {
                await this.db!.executeSql(
                    `INSERT INTO categories_cache (id, name, image, sub_categories) VALUES (?, ?, ?, ?)`,
                    [
                        category.id,
                        category.name,
                        category.image || null,
                        JSON.stringify(category.sub_categories || []),
                    ]
                );
            }

            console.log('✅ Categories cached successfully');
        } catch (error) {
            console.error('❌ Error caching categories:', error);
            throw error;
        }
    }

    async getCachedCategories(): Promise<Category[]> {
        if (!this.db) {
            await this.initDatabase();
        }

        try {
            const results = await this.db!.executeSql('SELECT * FROM categories_cache ORDER BY id');
            const categories: Category[] = [];

            if (results[0].rows.length > 0) {
                for (let i = 0; i < results[0].rows.length; i++) {
                    const item = results[0].rows.item(i);
                    categories.push({
                        id: item.id,
                        name: item.name,
                        image: item.image,
                        sub_categories: item.sub_categories ? JSON.parse(item.sub_categories) : [],
                        cached_at: item.cached_at,
                    });
                }
            }

            return categories;
        } catch (error) {
            console.error('❌ Error fetching cached categories:', error);
            return [];
        }
    }

    async closeDatabase(): Promise<void> {
        if (this.db) {
            await this.db.close();
            this.db = null;
            console.log('✅ Database closed');
        }
    }
}

export default new DatabaseService();

