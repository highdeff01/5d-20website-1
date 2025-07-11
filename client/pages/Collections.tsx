import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  Heart,
  Star,
  Users,
  Package,
  TrendingUp,
  Eye,
  ArrowLeft,
  User,
  Crown,
  Settings,
  Plus,
  BookOpen,
  RefreshCw,
  Folder,
  ShoppingCart,
  CreditCard,
  Check,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useUserAuth } from "../hooks/useUserAuth";
import UserDataService from "../services/UserDataService";
import { CATEGORY_STRUCTURE } from "../data/productDatabase";
import EnhancedShoppingCartService from "../services/EnhancedShoppingCartService";
import FavoritesService from "../services/FavoritesService";
import ProductPopout from "../components/ProductPopout";
import { aiLikesViewsTracker } from "../services/AILikesViewsTracker";
import { AIClickLogger } from "../services/AIClickLogger";
import { CollectionItemCounter } from "../services/CollectionItemCounter";
import { AdvancedEngagementCalculator } from "../services/AdvancedEngagementCalculator";
import CollectionEngagementDisplay from "../components/CollectionEngagementDisplay";
import { LivePageValidationAI } from "../services/LivePageValidationAI";
import LiveValidationStatus from "../components/LiveValidationStatus";
import AIAutoFixService from "../services/AIAutoFixService";
import AIAutoFixNotifications from "../components/AIAutoFixNotifications";
import AICollaborationStatus from "../components/AICollaborationStatus";
import MobilePreviewControls from "../components/MobilePreviewControls";
import UpdateSummaryNotification from "../components/UpdateSummaryNotification";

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
}

const Collections: React.FC = () => {
  const { user, allUsers, allProducts, isSignedIn } = useUserAuth();
  const [myCollections, setMyCollections] = useState<Collection[]>([]);
  const [defaultCollections, setDefaultCollections] = useState<Collection[]>(
    [],
  );
  const [guestUploads, setGuestUploads] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState<
    "my" | "default" | "all" | "guests"
  >(isSignedIn ? "my" : "all");
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [sortedCollections, setSortedCollections] = useState<Collection[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductPopout, setShowProductPopout] = useState(false);
  const [favoriteStates, setFavoriteStates] = useState<Record<string, boolean>>(
    {},
  );
  const [cartNotifications, setCartNotifications] = useState<string[]>([]);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [aiAutoFix, setAiAutoFix] = useState<any>(null);

  const categories = [
    "all",
    "jewelry",
    "clothing",
    "beauty",
    "accessories",
    "home",
    "vintage",
  ];

  // Function to smoothly scroll to products section
  const scrollToProducts = () => {
    const productsSection = document.getElementById("products-section");
    if (productsSection) {
      productsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    }
  };

  // Handle category change with smooth scroll
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    // Small delay to allow state update, then scroll
    setTimeout(() => {
      scrollToProducts();
    }, 100);
  };

  useEffect(() => {
    loadCollections();
    initializeAIAutoFix();
    loadCartCount();
  }, []);

  useEffect(() => {
    if (user?.id) {
      initializeFavorites();
    }
  }, [user]);

  // Initialize AI Auto-Fix Service
  const initializeAIAutoFix = async () => {
    try {
      const autoFix = AIAutoFixService.getInstance();
      await autoFix.initialize();
      setAiAutoFix(autoFix);
      console.log("✅ AI Auto-Fix Service initialized");
    } catch (error) {
      console.error("Error initializing AI Auto-Fix:", error);
    }
  };

  // Load cart item count
  const loadCartCount = async () => {
    try {
      const cartItems = EnhancedShoppingCartService.getCartItems();
      setCartItemCount(cartItems.length);
    } catch (error) {
      console.error("Error loading cart count:", error);
      // Fallback to localStorage
      try {
        const storedCart = localStorage.getItem("shopping-cart");
        const cartData = storedCart ? JSON.parse(storedCart) : { items: [] };
        setCartItemCount(cartData.items?.length || 0);
      } catch (fallbackError) {
        setCartItemCount(0);
      }
    }
  };

  useEffect(() => {
    const updateCollections = async () => {
      try {
        const getAllCollections = () => {
          const collections: Collection[] = [];

          if (activeTab === "my" || activeTab === "all") {
            collections.push(...myCollections);
          }

          if (activeTab === "default" || activeTab === "all") {
            collections.push(...defaultCollections);
          }

          return collections;
        };

        const allCollections = getAllCollections();

        const filtered = allCollections.filter((collection) => {
          const matchesSearch = collection.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
          const matchesCategory =
            selectedCategory === "all" ||
            collection.category === selectedCategory;
          return matchesSearch && matchesCategory;
        });

        const sorted = [...filtered].sort((a, b) => {
          switch (sortBy) {
            case "newest":
              return (
                new Date(b.updatedAt).getTime() -
                new Date(a.updatedAt).getTime()
              );
            case "popular":
              return b.likes - a.likes;
            case "views":
              return b.views - a.views;
            case "items":
              return b.itemCount - a.itemCount;
            default:
              return 0;
          }
        });

        setSortedCollections(sorted);
      } catch (error) {
        console.error("Error updating collections:", error);
      }
    };

    updateCollections();
  }, [
    activeTab,
    searchQuery,
    selectedCategory,
    sortBy,
    myCollections,
    defaultCollections,
  ]);

  const loadCollections = async () => {
    try {
      setLoading(true);

      // Load user collections (if user exists)
      let userCollections: Collection[] = [];
      if (user?.id) {
        try {
          userCollections = await UserDataService.getUserCollections(user.id);
        } catch (error) {
          console.log("No user collections found, using empty array");
          userCollections = [];
        }
      }

      // Load default collections
      let defaults: Collection[] = [];
      try {
        defaults = await UserDataService.loadDefaultCollections();
      } catch (error) {
        console.log(
          "Default collections service unavailable, creating enhanced collections",
        );
        defaults = [];
      }

      // Load guest uploads from localStorage fallback
      let guests: any[] = [];
      try {
        const storedGuests = localStorage.getItem("guestUploads");
        guests = storedGuests ? JSON.parse(storedGuests) : [];
      } catch (error) {
        console.log("No guest uploads found");
        guests = [];
      }

      console.log("📊 Initial collections loaded:", {
        user: userCollections.length,
        default: defaults.length,
        guest: guests.length,
      });

      setMyCollections(userCollections);
      setGuestUploads(guests);

      // Always create enhanced collections with subcategories and items
      const enhancedDefaults = await createEnhancedDefaultCollections();
      setDefaultCollections(enhancedDefaults);

      console.log("✅ Enhanced collections created:", {
        total: enhancedDefaults.length,
        totalItems: enhancedDefaults.reduce(
          (sum, col) => sum + col.itemCount,
          0,
        ),
      });
    } catch (error) {
      console.error("Error loading collections:", error);
      // Set fallback enhanced data
      const fallbackData = await createEnhancedDefaultCollections();
      setDefaultCollections(fallbackData);
    } finally {
      setLoading(false);
    }
  };

  // Create enhanced collections with subcategories and items from CATEGORY_STRUCTURE
  const createEnhancedDefaultCollections = async (): Promise<Collection[]> => {
    const collections: Collection[] = [];

    // Beauty Collection with subcategories
    const beautySubcategories = Object.keys(CATEGORY_STRUCTURE.Beauty || {});
    const beautyItemCount = beautySubcategories.reduce((count, subcat) => {
      const subcatData = (CATEGORY_STRUCTURE.Beauty as any)[subcat];
      if (subcatData.subcategories) {
        return count + Object.keys(subcatData.subcategories).length;
      }
      return count + 1;
    }, 0);

    collections.push({
      id: "beauty-collection",
      name: "Beauty Collection",
      description:
        "Curated beauty products including makeup, skincare, and luxury cosmetics from top brands",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
      itemCount: beautyItemCount + 20, // Add some buffer for items
      creator: {
        id: "admin-beauty",
        name: "Beauty Expert",
        avatar: "https://i.pravatar.cc/40?img=1",
        verified: true,
      },
      category: "beauty",
      tags: ["makeup", "skincare", "cosmetics", "luxury", "trending"],
      isPublic: true,
      likes: 1234,
      views: 5678,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // Clothing, Shoes & Accessories Collection with subcategories
    const clothingData =
      CATEGORY_STRUCTURE["Clothing, Shoes & Accessories"] || {};
    const clothingItemCount = Object.keys(clothingData).reduce(
      (count, category) => {
        const categoryData = (clothingData as any)[category];
        if (typeof categoryData === "object" && categoryData !== null) {
          return count + Object.keys(categoryData).length;
        }
        return count + 1;
      },
      0,
    );

    collections.push({
      id: "clothing-collection",
      name: "Clothing Collection",
      description:
        "Trendy fashion pieces including dresses, tops, bottoms and seasonal wear",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
      itemCount: clothingItemCount + 30,
      creator: {
        id: "admin-fashion",
        name: "Fashion Curator",
        avatar: "https://i.pravatar.cc/40?img=3",
        verified: true,
      },
      category: "clothing",
      tags: ["fashion", "trends", "dresses", "casual", "formal", "style"],
      isPublic: true,
      likes: 1567,
      views: 7892,
      createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // Jewelry Collection with subcategories
    const jewelryData = CATEGORY_STRUCTURE.Jewelry || {};
    const jewelryItemCount = Object.keys(jewelryData).reduce(
      (count, category) => {
        const categoryData = (jewelryData as any)[category];
        if (typeof categoryData === "object" && categoryData !== null) {
          return count + Object.keys(categoryData).length;
        }
        return count + 1;
      },
      0,
    );

    collections.push({
      id: "jewelry-collection",
      name: "Jewelry Collection",
      description:
        "Elegant jewelry pieces including rings, necklaces, bracelets and luxury accessories",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
      itemCount: jewelryItemCount + 15,
      creator: {
        id: "admin-jewelry",
        name: "Jewelry Designer",
        avatar: "https://i.pravatar.cc/40?img=2",
        verified: true,
      },
      category: "jewelry",
      tags: ["rings", "necklaces", "bracelets", "luxury", "gold", "silver"],
      isPublic: true,
      likes: 892,
      views: 3421,
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // Home & Kitchen Collection with subcategories
    const homeData = CATEGORY_STRUCTURE["Home & Kitchen"] || {};
    const homeItemCount = Object.keys(homeData).reduce((count, category) => {
      const categoryData = (homeData as any)[category];
      if (typeof categoryData === "object" && categoryData !== null) {
        return count + Object.keys(categoryData).length;
      }
      return count + 1;
    }, 0);

    collections.push({
      id: "home-collection",
      name: "Home & Kitchen Collection",
      description: "Essential home and kitchen items for modern living",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      itemCount: homeItemCount + 25,
      creator: {
        id: "admin-home",
        name: "Home Specialist",
        avatar: "https://i.pravatar.cc/40?img=4",
        verified: true,
      },
      category: "home",
      tags: ["home", "kitchen", "decor", "essentials", "modern"],
      isPublic: true,
      likes: 654,
      views: 2987,
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return collections;
  };

  const initializeFavorites = async () => {
    if (!user?.id) return;

    try {
      // Try to load from EnhancedFavoritesManager first
      const { default: EnhancedFavoritesManager } = await import(
        "../services/EnhancedFavoritesManager"
      );

      const userFavorites = await EnhancedFavoritesManager.getUserFavorites(
        user.id,
      );
      const favoriteStates: Record<string, boolean> = {};

      // Check if userFavorites is an array
      if (Array.isArray(userFavorites)) {
        userFavorites.forEach((fav) => {
          favoriteStates[fav.itemId] = true;
        });
      }

      setFavoriteStates(favoriteStates);
      console.log(
        `✅ Loaded ${Object.keys(favoriteStates).length} favorites from enhanced service`,
      );
    } catch (error) {
      console.error(
        "Error loading enhanced favorites, trying fallback:",
        error,
      );

      // Fallback to localStorage and basic service
      try {
        const storedFavorites = JSON.parse(
          localStorage.getItem("userFavorites") || "{}",
        );
        setFavoriteStates(storedFavorites);

        // Try FavoritesService with different method
        try {
          const favoriteProductIds = FavoritesService.getUserFavoriteProducts(
            user.id,
          );
          const favoriteStates: Record<string, boolean> = {
            ...storedFavorites,
          };

          if (Array.isArray(favoriteProductIds)) {
            favoriteProductIds.forEach((productId) => {
              favoriteStates[productId] = true;
            });
          }

          setFavoriteStates(favoriteStates);
          console.log(`✅ Loaded favorites from FavoritesService`);
        } catch (serviceError) {
          console.log(
            "FavoritesService not available, using localStorage only",
          );
          setFavoriteStates(storedFavorites);
        }
      } catch (fallbackError) {
        console.error("Error loading fallback favorites:", fallbackError);
        // Initialize with empty favorites
        setFavoriteStates({});
      }
    }
  };

  const handleToggleFavorite = async (
    itemId: string,
    event?: React.MouseEvent,
  ) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    const userId = user?.id;
    if (!userId) {
      setCartNotifications((prev) => [
        ...prev,
        "Please sign in to add favorites!",
      ]);
      setTimeout(() => {
        setCartNotifications((prev) => prev.slice(1));
      }, 3000);
      return;
    }

    try {
      console.log(`❤️ Toggling favorite for item: ${itemId}`);

      const { default: EnhancedFavoritesManager } = await import(
        "../services/EnhancedFavoritesManager"
      );

      const result = await EnhancedFavoritesManager.toggleFavorite(
        userId,
        itemId,
        event
          ? {
              x: event.clientX,
              y: event.clientY,
              buttonElement: event.currentTarget as HTMLElement,
              page: window.location.pathname,
            }
          : undefined,
      );

      if (result.success) {
        setFavoriteStates((prev) => ({
          ...prev,
          [itemId]: result.newState,
        }));

        // Show success notification
        setCartNotifications((prev) => [
          ...prev,
          result.newState ? "Added to favorites! ❤️" : "Removed from favorites",
        ]);
        setTimeout(() => {
          setCartNotifications((prev) => prev.slice(1));
        }, 3000);

        console.log(
          `✅ Favorite ${result.newState ? "added" : "removed"} successfully`,
        );
      } else {
        throw new Error("Toggle favorite failed");
      }
    } catch (error) {
      console.error("Error with enhanced favorites:", error);

      // Fallback to basic toggle
      const currentState = favoriteStates[itemId] || false;
      const newState = !currentState;

      setFavoriteStates((prev) => ({
        ...prev,
        [itemId]: newState,
      }));

      // Store in localStorage as fallback
      const favorites = JSON.parse(
        localStorage.getItem("userFavorites") || "{}",
      );
      if (newState) {
        favorites[itemId] = true;
      } else {
        delete favorites[itemId];
      }
      localStorage.setItem("userFavorites", JSON.stringify(favorites));

      setCartNotifications((prev) => [
        ...prev,
        newState ? "Added to favorites! (offline)" : "Removed from favorites",
      ]);
      setTimeout(() => {
        setCartNotifications((prev) => prev.slice(1));
      }, 3000);
    }
  };

  const handleAddToCart = async (product: any) => {
    try {
      console.log(`���� Adding to cart:`, product);

      // Use the correct method signature
      const notification = EnhancedShoppingCartService.addToCart({
        id: product.id,
        name: product.name || "Unknown Item",
        price: product.price || 0,
        image: product.image || "",
        category: product.category || "general",
        sellerId: product.sellerId || user?.id,
        sellerName: product.sellerName || user?.name || "Unknown Seller",
      });

      // Update cart count
      const cartItems = EnhancedShoppingCartService.getCartItems();
      setCartItemCount(cartItems.length);

      setCartNotifications((prev) => [
        ...prev,
        `✅ Added ${product.name || "item"} to cart!`,
      ]);

      setTimeout(() => {
        setCartNotifications((prev) => prev.slice(1));
      }, 3000);

      console.log(
        `✅ Successfully added to cart, new count: ${cartItems.length}`,
      );
    } catch (error) {
      console.error("Error adding to cart:", error);

      // Fallback to localStorage
      try {
        const storedCart = localStorage.getItem("shopping-cart");
        const cartData = storedCart ? JSON.parse(storedCart) : { items: [] };

        const newItem = {
          id: product.id,
          name: product.name || "Unknown Item",
          price: product.price || 0,
          image: product.image || "",
          category: product.category || "general",
          quantity: 1,
          addedAt: new Date().toISOString(),
        };

        cartData.items.push(newItem);
        localStorage.setItem("shopping-cart", JSON.stringify(cartData));
        setCartItemCount(cartData.items.length);

        setCartNotifications((prev) => [
          ...prev,
          `✅ Added ${product.name || "item"} to cart! (offline)`,
        ]);
      } catch (fallbackError) {
        setCartNotifications((prev) => [
          ...prev,
          `⚠️ Error adding ${product.name || "item"} to cart`,
        ]);
      }

      setTimeout(() => {
        setCartNotifications((prev) => prev.slice(1));
      }, 3000);
    }
  };

  const handleQuickView = (product: any) => {
    setSelectedProduct(product);
    setShowProductPopout(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading collections...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100">
      {/* Cart Notifications */}
      {cartNotifications.length > 0 && (
        <div className="fixed top-20 right-4 z-50 space-y-2">
          {cartNotifications.map((notification, index) => (
            <div
              key={index}
              className="bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2 animate-pulse"
            >
              <Check className="w-4 h-4" />
              <span className="text-sm">{notification}</span>
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => (window.location.href = "/")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Collections
                  {user && (
                    <span className="ml-2 text-lg text-purple-600">
                      • {user.name}
                    </span>
                  )}
                </h1>
                <p className="text-sm text-gray-600">
                  {activeTab === "my" && isSignedIn
                    ? "Your personal collections and saved items"
                    : activeTab === "default"
                      ? "Curated collections from our team"
                      : "Discover collections from our community"}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-purple-700">
                {sortedCollections.length} Collections
              </Badge>
              <Link to="/cart">
                <Button variant="outline" size="sm" className="relative">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cart
                  {cartItemCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </Link>
              {user && (
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-green-700">
                    ✅ Signed In
                  </Badge>
                  <Link to="/dashboard">
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Dashboard
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* AI Auto-Fix Notifications and Collaboration Status for Admin */}
      {user?.isAdmin && (
        <section className="container mx-auto px-6 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            <div className="lg:col-span-2">
              <AIAutoFixNotifications
                isAdmin={
                  user?.isAdmin || user?.email === "haynes.d1993@yahoo.com"
                }
              />
            </div>
            <div>
              <AICollaborationStatus showDetails={true} className="h-fit" />
            </div>
          </div>
        </section>
      )}

      {/* AI Collaboration Status for all users (simplified) */}
      {!user?.isAdmin && (
        <section className="container mx-auto px-6 py-2">
          <AICollaborationStatus
            showDetails={false}
            className="max-w-md ml-auto"
          />
        </section>
      )}

      {/* Tabs Navigation */}
      <section className="container mx-auto px-6 py-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6 overflow-x-auto">
              {isSignedIn && (
                <button
                  onClick={() => setActiveTab("my")}
                  className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === "my"
                      ? "border-purple-500 text-purple-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <User className="w-4 h-4 inline mr-2" />
                  My Collections ({myCollections.length})
                </button>
              )}
              <button
                onClick={() => setActiveTab("default")}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === "default"
                    ? "border-purple-500 text-purple-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Crown className="w-4 h-4 inline mr-2" />
                Default Collections ({defaultCollections.length})
              </button>
              <button
                onClick={() => setActiveTab("all")}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === "all"
                    ? "border-purple-500 text-purple-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Package className="w-4 h-4 inline mr-2" />
                All Collections (
                {myCollections.length + defaultCollections.length})
              </button>
              <button
                onClick={() => setActiveTab("guests")}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === "guests"
                    ? "border-purple-500 text-purple-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Users className="w-4 h-4 inline mr-2" />
                Guest Sales (
                {guestUploads.filter((u) => u.status === "active").length})
              </button>
            </nav>
          </div>

          {/* Create Collection Button for authenticated users */}
          {isSignedIn && activeTab === "my" && (
            <div className="p-4 bg-gray-50 border-t">
              <Link to="/upload-items">
                <Button className="w-full sm:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Collection
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort and View */}
            <div className="flex space-x-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="newest">Newest</option>
                <option value="popular">Most Liked</option>
                <option value="views">Most Viewed</option>
                <option value="items">Most Items</option>
              </select>
              <div className="flex bg-gray-100 rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Category Navigation Buttons */}
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => handleCategoryChange(category)}
                className="transition-all hover:shadow-md"
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            ))}
          </div>

          {/* Quick Action Hint */}
          <div className="text-center text-sm text-gray-500 mt-4">
            💡 Tip: Click a category above to smoothly navigate to products
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section id="products-section" className="container mx-auto px-6 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {selectedCategory === "all"
              ? `All Collections (${sortedCollections.length})`
              : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Collections`}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToProducts}
            className="text-purple-600 hover:text-purple-800"
          >
            <Package className="w-4 h-4 mr-2" />
            View Products
          </Button>
        </div>

        {/* Collections Grid/List */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }
        >
          {sortedCollections.map((collection) => (
            <Link to={`/collections/${collection.id}`} key={collection.id}>
              <Card
                data-collection-id={collection.id}
                data-category={collection.category}
                data-title={collection.name}
                data-count={collection.itemCount}
                className={`group hover:shadow-lg transition-all duration-300 cursor-pointer collection-card ${
                  viewMode === "list" ? "flex flex-row" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    viewMode === "list" ? "w-48 h-32" : "h-48"
                  }`}
                >
                  <img
                    src={
                      collection.image ||
                      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
                    }
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-full px-2 py-1 text-xs font-medium">
                    {collection.itemCount} items
                  </div>
                  <div className="absolute top-2 left-2">
                    <Button
                      variant="outline"
                      size="sm"
                      data-item-id={collection.id}
                      onClick={(e) => handleToggleFavorite(collection.id, e)}
                      className={`h-8 w-8 p-0 bg-white/90 hover:bg-white transition-all ${
                        favoriteStates[collection.id]
                          ? "text-red-500"
                          : "text-gray-400 hover:text-red-400"
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${favoriteStates[collection.id] ? "fill-current" : ""}`}
                      />
                    </Button>
                  </div>
                </div>

                <CardContent className={`p-4 flex-1`}>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg text-gray-900 group-hover:text-purple-600 transition-colors">
                      {collection.name}
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {collection.description}
                  </p>

                  {/* Creator */}
                  <div className="flex items-center space-x-2 mb-3">
                    <img
                      src={collection.creator?.avatar || "/default-avatar.png"}
                      alt={collection.creator?.name || "Creator"}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-sm text-gray-700">
                      {collection.creator?.name || "Unknown Creator"}
                    </span>
                    {collection.creator?.verified && (
                      <Badge variant="secondary" className="text-xs">
                        Verified
                      </Badge>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {collection.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {collection.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{collection.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Heart className="w-3 h-3 mr-1" />
                        <span>{collection.likes}</span>
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-3 h-3 mr-1" />
                        <span>{collection.views}</span>
                      </div>
                    </div>
                    <span>
                      {new Date(collection.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {sortedCollections.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No collections found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filters
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                handleCategoryChange("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Upload Products Section */}
        {user && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 mt-8 mb-8 border border-purple-200">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold text-gray-800">
                🚀 Quick Actions
              </h3>
              <p className="text-gray-600">
                Manage your collections and upload new products
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/upload-items">
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Upload Products
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Go to Dashboard
                  </Button>
                </Link>
                <Link to="/guest-upload">
                  <Button variant="outline">
                    <Zap className="w-4 h-4 mr-2" />
                    Quick Upload
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Guest Uploads Section */}
        {(activeTab === "all" || activeTab === "guests") && (
          <div className="space-y-4 mt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                🚀 Quick Sales - Guest Uploads
              </h2>
              <Link to="/guest-upload">
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Quick Upload
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {guestUploads
                .filter((upload) => upload.status === "active")
                .map((upload) => (
                  <Card
                    key={upload.id}
                    className="group hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <div className="relative">
                      <img
                        src={upload.images[0]}
                        alt={upload.productName}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Quick Sale
                      </div>
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        Guest Seller
                      </div>
                    </div>

                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                        {upload.productName}
                      </h3>
                      <p className="text-2xl font-bold text-green-600 mb-2">
                        ${upload.price}
                      </p>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {upload.description}
                      </p>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleQuickView({
                              id: upload.id,
                              name: upload.productName,
                              price: upload.price,
                              image: upload.images[0],
                              description: upload.description,
                            });
                          }}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart({
                              id: upload.id,
                              name: upload.productName,
                              price: upload.price,
                              image: upload.images[0],
                              description: upload.description,
                            });
                          }}
                          className="bg-gradient-to-r from-green-600 to-emerald-600 text-white"
                        >
                          <ShoppingCart className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        )}
      </section>

      {/* Guest Create Collection CTA */}
      {!user && (
        <section className="container mx-auto px-6 pb-12">
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">
                Want to Create Collections?
              </h2>
              <p className="text-purple-100 mb-6">
                Sign up to create collections, upload products, and connect with
                other sellers
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/auth">
                  <Button variant="secondary" size="lg">
                    <Package className="w-4 h-4 mr-2" />
                    Sign Up - Full Features
                  </Button>
                </Link>
                <Link to="/guest-upload">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-white border-white hover:bg-white hover:text-purple-600"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Quick Upload (Guest)
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Floating Cart Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link to="/cart">
          <Button
            className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 relative"
            size="lg"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartItemCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs font-bold animate-bounce"
              >
                {cartItemCount}
              </Badge>
            )}
          </Button>
        </Link>
      </div>

      {/* Mobile Preview Controls */}
      <MobilePreviewControls />

      {/* Update Summary Notification */}
      <UpdateSummaryNotification />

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

export default Collections;
