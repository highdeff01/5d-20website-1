import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Heart,
  Eye,
  User,
  Package,
  Plus,
  Grid3X3,
  List,
  Star,
  Filter,
  Search,
  Folder,
  ChevronRight,
  ShoppingCart,
  CreditCard,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useUserAuth } from "@/hooks/useUserAuth";
import { useShoppingCart } from "@/hooks/useShoppingCart";
import UserDataService from "@/services/UserDataService";
import { CATEGORY_STRUCTURE } from "@/data/productDatabase";
import FavoritesService from "@/services/FavoritesService";
import ProductPopout from "@/components/ProductPopout";

interface CollectionItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  brand?: string;
  dateAdded: string;
}

interface Subcategory {
  id: string;
  name: string;
  description: string;
  itemCount: number;
  items: CollectionItem[];
}

interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  itemCount: number;
  creator: {
    id: string;
    name: string;
    avatar: string;
    verified: boolean;
  };
  category: string;
  tags: string[];
  isPublic: boolean;
  likes: number;
  views: number;
  createdAt: string;
  updatedAt: string;
  items?: CollectionItem[];
  isHierarchical?: boolean;
  subcategories?: Subcategory[];
}

const CollectionDetail: React.FC = () => {
  const { collectionId } = useParams<{ collectionId: string }>();
  const { user, allProducts } = useUserAuth();
  const { addToCart } = useShoppingCart();
  const [collection, setCollection] = useState<Collection | null>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all");
  const [showSubcategories, setShowSubcategories] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductPopout, setShowProductPopout] = useState(false);
  const [favoriteStates, setFavoriteStates] = useState<Record<string, boolean>>(
    {},
  );

  useEffect(() => {
    loadCollection();
  }, [collectionId]);

  const loadCollection = async () => {
    if (!collectionId) return;

    try {
      setLoading(true);

      // First try to find in default collections
      const defaultCollections = await UserDataService.loadDefaultCollections();
      let foundCollection = defaultCollections.find(
        (c) => c.id === collectionId,
      );

      // If not found in defaults, try user collections
      if (!foundCollection && user?.id) {
        const userCollections = await UserDataService.getUserCollections(
          user.id,
        );
        foundCollection = userCollections.find((c) => c.id === collectionId);
      }

      if (foundCollection) {
        // Get items for this collection based on category
        const collectionItems = getCollectionItems(foundCollection);

        // Get subcategories if available in the category structure
        const subcategories = getSubcategories(foundCollection);

        setCollection({
          ...foundCollection,
          items: collectionItems,
          itemCount: collectionItems.length,
          views: foundCollection.views + 1, // Increment view count
          isHierarchical: subcategories.length > 0,
          subcategories: subcategories,
        });

        // Update view count in storage
        updateViewCount(foundCollection);
      }

      setLoading(false);
    } catch (error) {
      console.error("Error loading collection:", error);
      setLoading(false);
    }
  };

  const getCollectionItems = (collection: Collection): CollectionItem[] => {
    if (!allProducts) return [];

    // Filter products based on collection category
    const categoryMap: { [key: string]: string[] } = {
      jewelry: ["Jewelry"],
      clothing: ["Clothing"],
      beauty: ["Beauty"],
      shoes: ["Shoes"],
      accessories: ["Accessories"],
      home: ["Home"],
    };

    const categories = categoryMap[collection.category.toLowerCase()] || [
      collection.category,
    ];

    return allProducts
      .filter((product) => categories.includes(product.category))
      .slice(0, 20) // Limit to 20 items per collection
      .map((product) => ({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price.toString()),
        image: Array.isArray(product.images)
          ? product.images[0]
          : product.images,
        category: product.category,
        description: product.description,
        brand: product.brand,
        dateAdded: product.dateAdded || new Date().toISOString(),
      }));
  };

  const getSubcategories = (collection: Collection): Subcategory[] => {
    const collectionName = collection.name;
    const categoryData =
      CATEGORY_STRUCTURE[collectionName as keyof typeof CATEGORY_STRUCTURE];

    if (!categoryData) return [];

    const subcategories: Subcategory[] = [];

    Object.entries(categoryData).forEach(([subcatName, subcatData]) => {
      let itemCount = 0;
      const items: CollectionItem[] = [];

      if (typeof subcatData === "object" && subcatData !== null) {
        // Check if this subcategory has nested items or subcategories
        if ("subcategories" in subcatData) {
          // Has nested subcategories
          const nestedSubcats = subcatData.subcategories;
          if (nestedSubcats && typeof nestedSubcats === "object") {
            itemCount = Object.keys(nestedSubcats).length;
          }
        } else if ("price" in subcatData) {
          // Single item with price
          itemCount = 1;
          items.push({
            id: `${subcatName.toLowerCase().replace(/\s+/g, "-")}-1`,
            name: subcatName,
            price: subcatData.price,
            image: `https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop`,
            category: subcatName,
            description: `${subcatName} from ${collectionName} collection`,
            dateAdded: new Date().toISOString(),
          });
        } else {
          // Check for nested categories
          Object.entries(subcatData).forEach(([itemName, itemData]) => {
            if (typeof itemData === "object" && itemData !== null) {
              if ("price" in itemData) {
                itemCount++;
                items.push({
                  id: `${subcatName.toLowerCase().replace(/\s+/g, "-")}-${itemName.toLowerCase().replace(/\s+/g, "-")}`,
                  name: itemName,
                  price: itemData.price,
                  image: `https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop`,
                  category: subcatName,
                  description: `${itemName} from ${subcatName} subcategory`,
                  dateAdded: new Date().toISOString(),
                });
              } else {
                // Nested subcategories
                Object.entries(itemData).forEach(([nestedName, nestedData]) => {
                  if (
                    typeof nestedData === "object" &&
                    nestedData !== null &&
                    "price" in nestedData
                  ) {
                    itemCount++;
                    items.push({
                      id: `${subcatName.toLowerCase().replace(/\s+/g, "-")}-${itemName.toLowerCase().replace(/\s+/g, "-")}-${nestedName.toLowerCase().replace(/\s+/g, "-")}`,
                      name: nestedName,
                      price: nestedData.price,
                      image: `https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop`,
                      category: `${subcatName} > ${itemName}`,
                      description: `${nestedName} from ${itemName} in ${subcatName}`,
                      dateAdded: new Date().toISOString(),
                    });
                  }
                });
              }
            }
          });
        }
      }

      if (itemCount > 0) {
        subcategories.push({
          id: subcatName.toLowerCase().replace(/\s+/g, "-"),
          name: subcatName,
          description: `Browse ${subcatName} items in this collection`,
          itemCount,
          items,
        });
      }
    });

    return subcategories;
  };

  const updateViewCount = async (collection: Collection) => {
    try {
      // Update view count in localStorage for now
      const collections = await UserDataService.loadDefaultCollections();
      const updatedCollections = collections.map((c) =>
        c.id === collection.id ? { ...c, views: c.views + 1 } : c,
      );
      localStorage.setItem(
        "defaultCollections",
        JSON.stringify(updatedCollections),
      );
    } catch (error) {
      console.error("Error updating view count:", error);
    }
  };

  const toggleLike = () => {
    setIsLiked(!isLiked);
    if (collection) {
      setCollection({
        ...collection,
        likes: isLiked ? collection.likes - 1 : collection.likes + 1,
      });
    }
  };

  const handleAddToCart = (item: CollectionItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
    });
  };

  const handleQuickView = (item: CollectionItem) => {
    setSelectedProduct(item);
    setShowProductPopout(true);
  };

  const handleToggleFavorite = async (itemId: string, event?: React.MouseEvent) => {
    // Prevent event bubbling and default behavior
    if (event) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
    }

    const userId = user?.id;

    if (!userId) {
      alert("Please sign in to add favorites");
      return;
    }

    try {
      // Force URL parameter update for database sync
      const currentParams = new URLSearchParams(window.location.search);
      const timestamp = Date.now();

      // Add URL update for favorites tracking
      currentParams.set('favoriteUpdate', `${itemId}-${timestamp}`);
      window.history.replaceState({}, '', `${window.location.pathname}?${currentParams.toString()}`);

      // Use the enhanced favorites tracking AI
      const { favoritesTrackingAI } = await import(
        "../services/FavoritesTrackingAI"
      );

      // Check current state
      const isCurrentlyFavorited = favoritesTrackingAI.isFavorited(
        userId,
        itemId,
      );
      const action = isCurrentlyFavorited ? "remove" : "add";

      // Track the click with AI and force database sync
      const isNowFavorited = favoritesTrackingAI.trackFavoriteClick(
        userId,
        itemId,
        action,
      );

      // Send to all AI systems for update with force flag
      await Promise.all([
        // Original favorites service
        import("../services/FavoritesService").then(
          ({ default: FavoritesService }) =>
            FavoritesService.toggleFavorite(itemId, userId),
        ),
        // AI tracking systems
        import("../services/AdvancedEngagementCalculator").then(
          ({ AdvancedEngagementCalculator }) =>
            AdvancedEngagementCalculator.trackUserInteraction(
              userId,
              itemId,
              action === "add" ? "like" : "unlike",
              "collection_item"
            ),
        ),
        // Social features service
        import("../services/SocialFeaturesService").then(
          ({ default: SocialFeaturesService }) =>
            SocialFeaturesService.updateItemEngagement(itemId, action === "add" ? "like" : "unlike"),
        ),
      ]);

      // Update local state immediately for UI responsiveness
      setFavoriteStates((prev) => ({
        ...prev,
        [itemId]: isNowFavorited,
      }));

      // Clean URL parameter after 1 second
      setTimeout(() => {
        const params = new URLSearchParams(window.location.search);
        params.delete('favoriteUpdate');
        const newUrl = params.toString() ?
          `${window.location.pathname}?${params.toString()}` :
          window.location.pathname;
        window.history.replaceState({}, '', newUrl);
      }, 1000);

      // Dispatch custom event for other components
      window.dispatchEvent(new CustomEvent('favoritesUpdated', {
        detail: { itemId, userId, action, isNowFavorited }
      }));

      console.log(`✅ Collection Favorites: ${action} ${itemId} for user ${userId}`);
    } catch (error) {
      console.error("Error with collection favorites tracking:", error);

      // Fallback to original system
      const { default: FavoritesService } = await import("../services/FavoritesService");
      const isNowFavorited = FavoritesService.toggleFavorite(itemId, userId);
      setFavoriteStates((prev) => ({
        ...prev,
        [itemId]: isNowFavorited,
      }));
    }
  };

  // Handle collection-wide favorites
  const handleToggleCollectionFavorite = async (event?: React.MouseEvent) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    if (!user?.id || !collection) {
      alert("Please sign in to favorite collections");
      return;
    }

    try {
      // Toggle collection favorite
      await handleToggleFavorite(collection.id, event);

      // Also toggle all items in collection if user wants
      if (collection.items && collection.items.length > 0) {
        const shouldFavoriteAll = confirm(
          `Would you like to ${favoriteStates[collection.id] ? 'unfavorite' : 'favorite'} all items in this collection too?`
        );

        if (shouldFavoriteAll) {
          for (const item of collection.items) {
            await handleToggleFavorite(item.id);
            // Small delay to prevent overwhelming the system
            await new Promise(resolve => setTimeout(resolve, 100));
          }
        }
      }
    } catch (error) {
      console.error("Error toggling collection favorite:", error);
    }
              "favorite",
              {
                action,
                page: "collection-detail",
                timestamp: new Date().toISOString(),
              },
            ),
        ),
        // Social features
        import("../services/SocialFeaturesService").then(
          ({ default: SocialFeaturesService }) =>
            SocialFeaturesService.toggleProductFavorite(userId, itemId, ""),
        ),
      ]);

      // Force URL refresh to update all systems
      urlParams.set("favoriteUpdate", `${itemId}-${action}-${Date.now()}`);
      const newUrl = `${window.location.pathname}?${urlParams.toString()}`;

      // Update URL without full page reload but trigger state refresh
      window.history.replaceState({}, "", newUrl);

      // Force component re-render and data refresh
      window.dispatchEvent(
        new CustomEvent("favoritesUpdated", {
          detail: { itemId, action, userId, isNowFavorited },
        }),
      );

      // Update the favorites state immediately for UI responsiveness
      setFavoriteStates((prev) => ({
        ...prev,
        [itemId]: isNowFavorited,
      }));

      console.log(
        `✅ AI Favorites: ${action} ${itemId} for user ${userId} - URL updated`,
      );

      // Clear the URL parameter after a short delay
      setTimeout(() => {
        urlParams.delete("favoriteUpdate");
        const cleanUrl = urlParams.toString()
          ? `${window.location.pathname}?${urlParams.toString()}`
          : window.location.pathname;
        window.history.replaceState({}, "", cleanUrl);
      }, 1000);
    } catch (error) {
      console.error("Error with AI favorites tracking:", error);

      // Fallback with URL refresh
      const isNowFavorited = !favoriteStates[itemId];
      setFavoriteStates((prev) => ({
        ...prev,
        [itemId]: isNowFavorited,
      }));

      // Still update URL for fallback
      const urlParams = new URLSearchParams(window.location.search);
      urlParams.set("favoriteUpdate", `${itemId}-fallback-${Date.now()}`);
      window.history.replaceState(
        {},
        "",
        `${window.location.pathname}?${urlParams.toString()}`,
      );
    }
  };

  // Initialize favorites state
  useEffect(() => {
    const userId = user?.id;
    const favorites = FavoritesService.getFavorites(userId);
    const favStates: Record<string, boolean> = {};
    favorites.forEach((productId) => {
      favStates[productId] = true;
    });
    setFavoriteStates(favStates);
  }, [user]);

  // Get items based on selected subcategory
  const getDisplayItems = (): CollectionItem[] => {
    if (!collection) return [];

    let items: CollectionItem[] = [];

    if (collection.isHierarchical && collection.subcategories) {
      if (selectedSubcategory === "all") {
        // Show all items from all subcategories
        items = collection.subcategories.flatMap((sub) => sub.items);
      } else {
        // Show items from selected subcategory
        const subcategory = collection.subcategories.find(
          (sub) => sub.id === selectedSubcategory,
        );
        items = subcategory?.items || [];
      }
    } else {
      // Traditional collection
      items = collection.items || [];
    }

    // Apply search filter
    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  };

  const filteredItems = getDisplayItems();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading collection...</p>
        </div>
      </div>
    );
  }

  if (!collection) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Collection Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The collection you're looking for doesn't exist.
          </p>
          <Link to="/collections">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Collections
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/collections">
              <Button
                variant="ghost"
                className="text-gray-600 hover:text-gray-800"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Collections
              </Button>
            </Link>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={toggleLike}
                className={`${isLiked ? "bg-red-50 text-red-600 border-red-200" : ""}`}
              >
                <Heart
                  className={`w-4 h-4 mr-2 ${isLiked ? "fill-current" : ""}`}
                />
                {collection.likes}
              </Button>
              <div className="flex items-center text-gray-600">
                <Eye className="w-4 h-4 mr-1" />
                {collection.views}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Header */}
      <div className="container mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="md:flex">
            <div className="md:w-1/3">
              <img
                src={
                  collection.image ||
                  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
                }
                alt={collection.name}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="md:w-2/3 p-6 md:p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    {collection.name}
                  </h1>
                  <p className="text-gray-600 text-lg">
                    {collection.description}
                  </p>
                </div>
                {collection.creator?.verified && (
                  <Badge className="bg-blue-100 text-blue-800">
                    <Star className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <img
                    src={collection.creator?.avatar || "/default-avatar.png"}
                    alt={collection.creator?.name || "Creator"}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="font-medium text-gray-800">
                    {collection.creator?.name || "Unknown Creator"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {collection.tags?.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Package className="w-4 h-4 mr-1" />
                    {collection.itemCount} items
                  </div>
                  <div className="flex items-center">
                    <Heart className="w-4 h-4 mr-1" />
                    {collection.likes} likes
                  </div>
                  <div className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    {collection.views} views
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Items Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Items ({filteredItems.length})
            </h2>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Subcategory Navigation - only show for hierarchical collections */}
          {collection.isHierarchical &&
            collection.subcategories &&
            collection.subcategories.length > 0 && (
              <div className="mb-6">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Folder className="w-5 h-5 text-purple-600" />
                      <h3 className="font-semibold text-gray-800">
                        Browse by Category
                      </h3>
                      <Badge variant="secondary" className="text-purple-700">
                        {collection.subcategories.length} subcategories
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowSubcategories(!showSubcategories)}
                      className="text-purple-600 hover:text-purple-800"
                    >
                      {showSubcategories
                        ? "Hide Categories"
                        : "Show Categories"}
                    </Button>
                  </div>

                  {showSubcategories && (
                    <div className="space-y-3">
                      {/* All Items Button */}
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant={
                            selectedSubcategory === "all"
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          onClick={() => setSelectedSubcategory("all")}
                          className="flex items-center space-x-2 bg-white border-purple-200 hover:bg-purple-50"
                        >
                          <Package className="w-4 h-4" />
                          <span>All Items</span>
                          <Badge variant="secondary" className="ml-1">
                            {collection.subcategories.reduce(
                              (sum, sub) => sum + sub.itemCount,
                              0,
                            )}
                          </Badge>
                        </Button>
                      </div>

                      {/* Subcategory Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {collection.subcategories.map((subcategory) => (
                          <Card
                            key={subcategory.id}
                            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                              selectedSubcategory === subcategory.id
                                ? "bg-purple-100 border-purple-300 shadow-md"
                                : "bg-white border-gray-200 hover:bg-purple-50"
                            }`}
                            onClick={() =>
                              setSelectedSubcategory(subcategory.id)
                            }
                          >
                            <CardContent className="p-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <Folder
                                    className={`w-4 h-4 ${
                                      selectedSubcategory === subcategory.id
                                        ? "text-purple-600"
                                        : "text-gray-500"
                                    }`}
                                  />
                                  <span
                                    className={`font-medium text-sm ${
                                      selectedSubcategory === subcategory.id
                                        ? "text-purple-800"
                                        : "text-gray-700"
                                    }`}
                                  >
                                    {subcategory.name}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Badge
                                    variant={
                                      selectedSubcategory === subcategory.id
                                        ? "default"
                                        : "secondary"
                                    }
                                    className="text-xs"
                                  >
                                    {subcategory.itemCount}
                                  </Badge>
                                  <ChevronRight
                                    className={`w-3 h-3 ${
                                      selectedSubcategory === subcategory.id
                                        ? "text-purple-600"
                                        : "text-gray-400"
                                    }`}
                                  />
                                </div>
                              </div>
                              <p className="text-xs text-gray-600 mt-1">
                                {subcategory.description}
                              </p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Active Subcategory Info */}
                  {selectedSubcategory !== "all" && showSubcategories && (
                    <div className="mt-4 p-3 bg-white rounded-lg border border-purple-200">
                      <div className="flex items-center space-x-2 text-sm">
                        <Folder className="w-4 h-4 text-purple-600" />
                        <span className="font-medium text-purple-800">
                          Viewing:{" "}
                          {
                            collection.subcategories.find(
                              (sub) => sub.id === selectedSubcategory,
                            )?.name
                          }
                        </span>
                        <Badge variant="outline" className="text-purple-700">
                          {
                            collection.subcategories.find(
                              (sub) => sub.id === selectedSubcategory,
                            )?.itemCount
                          }{" "}
                          items
                        </Badge>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No Items Found
              </h3>
              <p className="text-gray-500">
                {searchQuery
                  ? "No items match your search criteria."
                  : "This collection doesn't have any items yet."}
              </p>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-4"
              }
            >
              {filteredItems.map((item) => (
                <Card
                  key={item.id}
                  className={`group hover:shadow-lg transition-all duration-300 cursor-pointer ${
                    viewMode === "list" ? "flex flex-row" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      viewMode === "list" ? "w-32 h-24" : "h-48"
                    }`}
                  >
                    <img
                      src={
                        item.image ||
                        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&w=300&h=300&fit=crop"
                      }
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&w=300&h=300&fit=crop";
                      }}
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-full px-2 py-1 text-xs font-medium">
                      ${item.price}
                    </div>
                    <div className="absolute top-2 left-2 flex space-x-1">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleToggleFavorite(item.id);
                        }}
                      >
                        <Heart
                          className={`w-3 h-3 ${favoriteStates[item.id] ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                        />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleQuickView(item);
                        }}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <CardContent
                    className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}
                  >
                    <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                      {item.brand && (
                        <span className="text-xs text-gray-500">
                          {item.brand}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-purple-600">
                        ${item.price}
                      </span>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleAddToCart(item)}
                          className="text-xs"
                        >
                          <ShoppingCart className="w-3 h-3 mr-1" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Product Popout */}
      {showProductPopout && selectedProduct && (
        <ProductPopout
          product={selectedProduct}
          isOpen={showProductPopout}
          onClose={() => setShowProductPopout(false)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
};

export default CollectionDetail;