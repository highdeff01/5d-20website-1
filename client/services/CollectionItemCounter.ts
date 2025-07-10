/**
 * Collection Item Counter Service
 * Fetches actual item counts from pages and compares with database
 */

export interface CollectionItemCount {
  collectionId: string;
  collectionName: string;
  pageCount: number;
  databaseCount: number;
  actualItems: any[];
  mismatch: boolean;
  lastChecked: string;
}

class CollectionItemCounterService {
  private itemCounts: Map<string, CollectionItemCount> = new Map();

  /**
   * Get accurate item count for a collection
   */
  async getCollectionItemCount(collectionName: string): Promise<number> {
    try {
      // First, try to get from database
      const databaseCount = this.getDatabaseItemCount(collectionName);

      // Then, calculate actual items from various sources
      const actualItems = this.getActualItems(collectionName);

      // Return the actual count
      return actualItems.length;
    } catch (error) {
      console.error("Error getting collection item count:", error);
      return 0;
    }
  }

  /**
   * Get detailed collection statistics
   */
  async getDetailedCollectionStats(
    collectionName: string,
  ): Promise<CollectionItemCount> {
    try {
      const collectionId = this.generateCollectionId(collectionName);

      // Get database count
      const databaseCount = this.getDatabaseItemCount(collectionName);

      // Get actual items
      const actualItems = this.getActualItems(collectionName);
      const pageCount = actualItems.length;

      const stats: CollectionItemCount = {
        collectionId,
        collectionName,
        pageCount,
        databaseCount,
        actualItems,
        mismatch: pageCount !== databaseCount,
        lastChecked: new Date().toISOString(),
      };

      this.itemCounts.set(collectionId, stats);
      this.saveItemCounts();

      return stats;
    } catch (error) {
      console.error("Error getting detailed collection stats:", error);
      return {
        collectionId: this.generateCollectionId(collectionName),
        collectionName,
        pageCount: 0,
        databaseCount: 0,
        actualItems: [],
        mismatch: false,
        lastChecked: new Date().toISOString(),
      };
    }
  }

  /**
   * Fix collection item counts by syncing database with actual items
   */
  async fixCollectionItemCounts(): Promise<{
    fixed: number;
    errors: string[];
  }> {
    const errors: string[] = [];
    let fixed = 0;

    try {
      const collections = this.getAllCollections();

      for (const collection of collections) {
        try {
          const stats = await this.getDetailedCollectionStats(collection.name);

          if (stats.mismatch) {
            // Update database with actual count
            await this.updateDatabaseItemCount(
              collection.name,
              stats.actualItems,
            );
            fixed++;
          }
        } catch (error) {
          errors.push(`Error fixing ${collection.name}: ${error.message}`);
        }
      }

      return { fixed, errors };
    } catch (error) {
      errors.push(`General error: ${error.message}`);
      return { fixed, errors };
    }
  }

  /**
   * Get database item count for a collection
   */
  private getDatabaseItemCount(collectionName: string): number {
    try {
      // Get products from database
      const products = JSON.parse(localStorage.getItem("products") || "[]");

      // Map collection names to categories
      const categoryMap = this.getCollectionCategoryMap();
      const categories = categoryMap[collectionName.toLowerCase()] || [
        collectionName,
      ];

      // Count items in this collection's categories
      const count = products.filter((product: any) =>
        categories.some(
          (category) =>
            product.category?.toLowerCase().includes(category.toLowerCase()) ||
            product.name?.toLowerCase().includes(category.toLowerCase()),
        ),
      ).length;

      return count;
    } catch (error) {
      console.error("Error getting database item count:", error);
      return 0;
    }
  }

  /**
   * Get actual items for a collection from various sources
   */
  private getActualItems(collectionName: string): any[] {
    try {
      const items: any[] = [];

      // Get from products database
      const products = JSON.parse(localStorage.getItem("products") || "[]");
      const categoryMap = this.getCollectionCategoryMap();
      const categories = categoryMap[collectionName.toLowerCase()] || [
        collectionName,
      ];

      // Filter products by category
      const categoryProducts = products.filter((product: any) =>
        categories.some(
          (category) =>
            product.category?.toLowerCase().includes(category.toLowerCase()) ||
            product.name?.toLowerCase().includes(category.toLowerCase()),
        ),
      );
      items.push(...categoryProducts);

      // Get from guest uploads
      const guestUploads = JSON.parse(
        localStorage.getItem("guestUploads") || "[]",
      );
      const guestCategoryProducts = guestUploads.filter((upload: any) =>
        categories.some(
          (category) =>
            upload.category?.toLowerCase().includes(category.toLowerCase()) ||
            upload.productName?.toLowerCase().includes(category.toLowerCase()),
        ),
      );
      items.push(...guestCategoryProducts);

      // Get from user collections
      const userCollections = this.getUserCollectionItems(collectionName);
      items.push(...userCollections);

      // Get from default/system collections
      const defaultItems = this.getDefaultCollectionItems(collectionName);
      items.push(...defaultItems);

      // Remove duplicates based on ID
      const uniqueItems = items.filter(
        (item, index, self) =>
          index === self.findIndex((i) => i.id === item.id),
      );

      return uniqueItems;
    } catch (error) {
      console.error("Error getting actual items:", error);
      return [];
    }
  }

  /**
   * Get collection category mapping
   */
  private getCollectionCategoryMap(): Record<string, string[]> {
    return {
      "beauty collection": [
        "beauty",
        "makeup",
        "cosmetic",
        "skincare",
        "fragrance",
      ],
      "jewelry collection": [
        "jewelry",
        "ring",
        "necklace",
        "bracelet",
        "earring",
      ],
      "clothing collection": ["clothing", "dress", "shirt", "pants", "skirt"],
      "accessories collection": ["accessory", "bag", "purse", "belt", "scarf"],
      "shoes collection": ["shoe", "boot", "sneaker", "heel", "sandal"],
      "home collection": ["home", "decor", "furniture", "kitchen", "bedroom"],
      "vintage collection": ["vintage", "antique", "retro", "classic"],
      "luxury collection": ["luxury", "designer", "premium", "high-end"],
    };
  }

  /**
   * Get user collection items
   */
  private getUserCollectionItems(collectionName: string): any[] {
    try {
      const userCollections = JSON.parse(
        localStorage.getItem("userCollections") || "{}",
      );
      const items: any[] = [];

      Object.values(userCollections).forEach((collections: any) => {
        if (Array.isArray(collections)) {
          collections.forEach((collection: any) => {
            if (
              collection.name
                ?.toLowerCase()
                .includes(collectionName.toLowerCase())
            ) {
              if (collection.items) {
                items.push(...collection.items);
              }
            }
          });
        }
      });

      return items;
    } catch (error) {
      console.error("Error getting user collection items:", error);
      return [];
    }
  }

  /**
   * Get default collection items
   */
  private getDefaultCollectionItems(collectionName: string): any[] {
    try {
      const defaultCollections = JSON.parse(
        localStorage.getItem("defaultCollections") || "[]",
      );
      const items: any[] = [];

      defaultCollections.forEach((collection: any) => {
        if (
          collection.name?.toLowerCase().includes(collectionName.toLowerCase())
        ) {
          if (collection.items) {
            items.push(...collection.items);
          }
          // Also check subcategories for detailed collections
          if (collection.subcategories) {
            Object.values(collection.subcategories).forEach(
              (subcategory: any) => {
                if (subcategory.items) {
                  items.push(...subcategory.items);
                }
              },
            );
          }
        }
      });

      return items;
    } catch (error) {
      console.error("Error getting default collection items:", error);
      return [];
    }
  }

  /**
   * Get all available collections
   */
  private getAllCollections(): Array<{ name: string; id: string }> {
    const collections: Array<{ name: string; id: string }> = [];

    try {
      // Get default collections
      const defaultCollections = JSON.parse(
        localStorage.getItem("defaultCollections") || "[]",
      );
      defaultCollections.forEach((collection: any) => {
        collections.push({
          name: collection.name,
          id: collection.id,
        });
      });

      // Get user collections
      const userCollections = JSON.parse(
        localStorage.getItem("userCollections") || "{}",
      );
      Object.values(userCollections).forEach((userColls: any) => {
        if (Array.isArray(userColls)) {
          userColls.forEach((collection: any) => {
            collections.push({
              name: collection.name,
              id: collection.id,
            });
          });
        }
      });

      // Add standard collections
      const standardCollections = [
        "Beauty Collection",
        "Jewelry Collection",
        "Clothing Collection",
        "Accessories Collection",
        "Shoes Collection",
        "Home Collection",
        "Vintage Collection",
      ];

      standardCollections.forEach((name) => {
        if (
          !collections.find((c) => c.name.toLowerCase() === name.toLowerCase())
        ) {
          collections.push({
            name,
            id: this.generateCollectionId(name),
          });
        }
      });
    } catch (error) {
      console.error("Error getting all collections:", error);
    }

    return collections;
  }

  /**
   * Update database item count
   */
  private async updateDatabaseItemCount(
    collectionName: string,
    actualItems: any[],
  ): Promise<void> {
    try {
      // Update collection metadata
      const collections = JSON.parse(
        localStorage.getItem("defaultCollections") || "[]",
      );

      const collectionIndex = collections.findIndex(
        (c: any) => c.name.toLowerCase() === collectionName.toLowerCase(),
      );

      if (collectionIndex !== -1) {
        collections[collectionIndex].itemCount = actualItems.length;
        collections[collectionIndex].items = actualItems;
        collections[collectionIndex].lastUpdated = new Date().toISOString();

        localStorage.setItem("defaultCollections", JSON.stringify(collections));
      }

      // Also update any specific collection count storage
      const collectionCounts = JSON.parse(
        localStorage.getItem("collectionCounts") || "{}",
      );
      collectionCounts[collectionName.toLowerCase()] = {
        count: actualItems.length,
        lastUpdated: new Date().toISOString(),
        items: actualItems.map((item) => item.id),
      };
      localStorage.setItem(
        "collectionCounts",
        JSON.stringify(collectionCounts),
      );
    } catch (error) {
      console.error("Error updating database item count:", error);
      throw error;
    }
  }

  /**
   * Get real-time collection count (for use in components)
   */
  async getRealTimeCollectionCount(collectionName: string): Promise<number> {
    // Check cache first
    const cached = this.itemCounts.get(
      this.generateCollectionId(collectionName),
    );

    if (cached && this.isCacheValid(cached.lastChecked)) {
      return cached.pageCount;
    }

    // Get fresh count
    const stats = await this.getDetailedCollectionStats(collectionName);
    return stats.pageCount;
  }

  /**
   * Check if cache is valid (within 5 minutes)
   */
  private isCacheValid(lastChecked: string): boolean {
    const cacheTime = new Date(lastChecked).getTime();
    const now = Date.now();
    const fiveMinutes = 5 * 60 * 1000;

    return now - cacheTime < fiveMinutes;
  }

  /**
   * Generate collection ID
   */
  private generateCollectionId(collectionName: string): string {
    return collectionName
      .toLowerCase()
      .replace(/\s+/g, "_")
      .replace(/[^a-z0-9_]/g, "");
  }

  /**
   * Save item counts to storage
   */
  private saveItemCounts(): void {
    try {
      const data = Array.from(this.itemCounts.entries());
      localStorage.setItem("collectionItemCounts", JSON.stringify(data));
    } catch (error) {
      console.error("Error saving item counts:", error);
    }
  }

  /**
   * Load item counts from storage
   */
  private loadItemCounts(): void {
    try {
      const saved = localStorage.getItem("collectionItemCounts");
      if (saved) {
        const data = JSON.parse(saved);
        this.itemCounts = new Map(data);
      }
    } catch (error) {
      console.error("Error loading item counts:", error);
    }
  }

  constructor() {
    this.loadItemCounts();
  }
}

// Export singleton instance
export const CollectionItemCounter = new CollectionItemCounterService();
export default CollectionItemCounter;
