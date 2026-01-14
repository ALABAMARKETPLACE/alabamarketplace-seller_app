# Offline Category & Subcategory Storage Solution

## Problem
When products are saved offline in SQLite, only category and subcategory **IDs** were stored, not the actual names. This meant:
- Offline products would only show category/subcategory as numbers
- The app depended on the categories cache to lookup names
- If cache was unavailable, users couldn't see readable category information

## Solution Implemented

### 1. Updated Database Schema
**File: `src/services/database.ts`**

Added two new fields to the `offline_products` table:
- `category_name` (TEXT) - Stores the actual category name
- `subcategory_name` (TEXT) - Stores the actual subcategory name

```sql
CREATE TABLE IF NOT EXISTS offline_products (
  ...
  category INTEGER NOT NULL,
  category_name TEXT NOT NULL,          -- NEW
  subCategory INTEGER NOT NULL,
  subcategory_name TEXT NOT NULL,       -- NEW
  ...
)
```

### 2. Updated TypeScript Interface
**File: `src/services/database.ts:12-39`**

```typescript
export interface OfflineProduct {
    id?: number;
    local_id: string;
    name: string;
    description: string;
    category: number;
    category_name: string;              // NEW
    subCategory: number;
    subcategory_name: string;           // NEW
    // ... other fields
}
```

### 3. Updated Save Method
**File: `src/services/database.ts:119-164`**

Modified `saveOfflineProduct()` to accept and store the category/subcategory names:
```typescript
async saveOfflineProduct(product: Omit<OfflineProduct, 'id' | 'created_at' | 'updated_at' | 'synced'>) {
    // Now saves both ID and name for category/subcategory
    INSERT INTO offline_products (
        ..., category, category_name, subCategory, subcategory_name, ...
    ) VALUES (?, ?, ?, ?, ...)
}
```

### 4. Updated Product Creation Logic
**File: `src/screens/products/components/addProduct.tsx:361-403`**

When saving offline, now captures and stores category/subcategory names:
```typescript
// Get category and subcategory names
const categoryName = getCategoryName();
const subcategoryName = getSubCategoryName();

const offlineProduct = {
    local_id: localId,
    name: name.trim(),
    category: Number(selectedCategory),
    category_name: categoryName,           // NEW
    subCategory: Number(selectedSubCategory),
    subcategory_name: subcategoryName,     // NEW
    // ... other fields
};

await DatabaseService.saveOfflineProduct(offlineProduct);
```

### 5. Added Database Migration
**File: `src/services/database.ts:121-222`**

Added automatic migration logic that:
1. **Checks for existing columns** - Uses `PRAGMA table_info()` to detect if the new columns exist
2. **Adds columns if missing** - Executes `ALTER TABLE` to add `category_name` and `subcategory_name`
3. **Populates existing data** - Automatically fills in missing category names from the categories cache

```typescript
private async migrateDatabase(): Promise<void> {
    // Check if columns exist
    const tableInfo = await this.db.executeSql('PRAGMA table_info(offline_products)');

    // Add columns if missing
    if (!columns.includes('category_name')) {
        await this.db.executeSql(
            `ALTER TABLE offline_products ADD COLUMN category_name TEXT DEFAULT ''`
        );
    }

    // Populate missing names from cache
    await this.populateMissingCategoryNames();
}
```

## Benefits

✅ **Self-contained offline products** - Each product now has complete category/subcategory information
✅ **No cache dependency** - Products display correctly even if categories cache is unavailable
✅ **Backward compatible** - Migration logic handles existing databases seamlessly
✅ **Better sync reliability** - Category/subcategory names are preserved during sync process
✅ **Improved user experience** - Users see readable category names, not just IDs

## How It Works When Offline

1. **User creates a product offline**
   - Selects category (e.g., "Electronics") and subcategory (e.g., "Smartphones")
   - Both ID and name are captured

2. **Product is saved to SQLite**
   ```
   category: 5
   category_name: "Electronics"
   subCategory: 23
   subcategory_name: "Smartphones"
   ```

3. **Product is displayed**
   - Shows "Electronics > Smartphones" instead of "5 > 23"
   - Works even if categories cache is cleared

4. **Product is synced when online**
   - Category and subcategory IDs are sent to server
   - Names are preserved for local display

## Testing the Solution

1. **Fresh Installation:**
   - Create a new product offline
   - Verify category and subcategory names are saved
   - Check offline products list displays names correctly

2. **Existing Database:**
   - App automatically migrates old database
   - Existing products get category names populated from cache
   - New products save with names

3. **Offline Scenario:**
   - Disconnect from internet
   - Create products with various categories
   - All should show proper category/subcategory names

## Files Modified

1. `src/services/database.ts` - Updated schema, interface, and added migration
2. `src/screens/products/components/addProduct.tsx` - Updated to save category names

## Database Migration Details

The migration is **automatic** and **safe**:
- Runs every time the database is initialized
- Uses `IF NOT EXISTS` to avoid duplicate columns
- Catches errors gracefully
- Doesn't throw exceptions that would crash the app
- Populates missing data from categories cache when available
