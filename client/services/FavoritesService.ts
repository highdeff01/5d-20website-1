// Unified Favorites Service - Handles both user and guest favorites
import SocialFeaturesService from "./SocialFeaturesService";

export interface FavoriteItem {
  id: string;
  productId: string;
  userId?: string; // undefined for guests
  dateAdded: string;
}

class FavoritesService {
  private guestFavorites: string[] = [];

  constructor() {
    this.loadGuestFavorites();
  }

  // ===== UNIFIED FAVORITES MANAGEMENT =====

  /**
   * Toggle favorite for both users and guests
   */
  toggleFavorite(
    productId: string,
    userId?: string,
    sellerId?: string,
  ): boolean {
    if (userId) {
      // User is signed in - use SocialFeaturesService
      return SocialFeaturesService.toggleProductFavorite(
        userId,
        productId,
        sellerId || "",
      );
    } else {
      // Guest user - use localStorage
      return this.toggleGuestFavorite(productId);
    }
  }

  /**
   * Check if product is favorited by user or guest
   */
  isFavorited(productId: string, userId?: string): boolean {
    if (userId) {
      // Check user favorites in SocialFeaturesService
      const userFavorites = SocialFeaturesService.getUserFavorites(userId);
      return userFavorites.some((fav) => fav.productId === productId);
    } else {
      // Check guest favorites
      return this.guestFavorites.includes(productId);
    }
  }

  /**
   * Get all favorites for user or guest
   */
  getFavorites(userId?: string): string[] {
    if (userId) {
      // Get user favorites from SocialFeaturesService
      const userFavorites = SocialFeaturesService.getUserFavorites(userId);
      return userFavorites.map((fav) => fav.productId);
    } else {
      // Get guest favorites
      return [...this.guestFavorites];
    }
  }

  /**
   * Get favorite count for a specific product
   */
  getFavoriteCount(productId: string): number {
    // Get count from SocialFeaturesService (user favorites)
    const socialFavorites =
      SocialFeaturesService.getProductFavorites(productId);

    // Add guest favorites count (approximate)
    const guestCount = this.guestFavorites.includes(productId) ? 1 : 0;

    return socialFavorites.length + guestCount;
  }

  /**
   * Migrate guest favorites when user signs in
   */
  migrateGuestFavoritesToUser(userId: string, sellerId: string = ""): void {
    // Transfer all guest favorites to user account
    this.guestFavorites.forEach((productId) => {
      SocialFeaturesService.toggleProductFavorite(userId, productId, sellerId);
    });

    // Clear guest favorites after migration
    this.clearGuestFavorites();
  }

  // ===== GUEST FAVORITES =====

  private toggleGuestFavorite(productId: string): boolean {
    const index = this.guestFavorites.indexOf(productId);

    if (index > -1) {
      // Remove from favorites
      this.guestFavorites.splice(index, 1);
      this.saveGuestFavorites();
      return false;
    } else {
      // Add to favorites
      this.guestFavorites.push(productId);
      this.saveGuestFavorites();
      return true;
    }
  }

  private loadGuestFavorites(): void {
    try {
      const saved = localStorage.getItem("guestFavorites");
      if (saved) {
        this.guestFavorites = JSON.parse(saved);
      }
    } catch (error) {
      console.error("Error loading guest favorites:", error);
      this.guestFavorites = [];
    }
  }

  private saveGuestFavorites(): void {
    try {
      localStorage.setItem(
        "guestFavorites",
        JSON.stringify(this.guestFavorites),
      );
    } catch (error) {
      console.error("Error saving guest favorites:", error);
    }
  }

  private clearGuestFavorites(): void {
    this.guestFavorites = [];
    localStorage.removeItem("guestFavorites");
  }

  // ===== ANALYTICS =====

  /**
   * Get guest favorites analytics
   */
  getGuestFavoritesAnalytics() {
    return {
      totalGuestFavorites: this.guestFavorites.length,
      favoriteProductIds: [...this.guestFavorites],
    };
  }

  /**
   * Get combined favorites analytics (users + guests)
   */
  getAllFavoritesAnalytics() {
    const guestAnalytics = this.getGuestFavoritesAnalytics();

    // Note: User analytics would come from SocialFeaturesService
    // This provides guest-specific data for admin dashboard

    return {
      guestFavorites: guestAnalytics,
      // userFavorites would be handled by SocialFeaturesService
    };
  }
}

// Export singleton instance
export default new FavoritesService();
